import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const properties = { 'sub-text': '', 'sub-visibility': true, path: '/tmp/lesson.mkv', 'media-title': 'Lesson', 'time-pos': 12 };
const observers = {}, messages = {}, events = {}, pending = [], osd = [];
const files = {};
const mp = {
  options: { read_options() {} },
  utils: {
    read_file(path) { if (!(path in files)) throw new Error('missing'); return files[path]; },
    write_file(path, text) { files[path.replace(/^file:\/\//, '')] = text; },
    file_info(path) { return path.endsWith('.jpg') ? { is_file: true } : undefined; },
    join_path(a, b) { return b.startsWith('/') ? b : a + '/' + b; }
  },
  command_native(args) { return args[0] === 'expand-path' ? args[1].replace('~~state', '/state').replace('~', '/home/test') : undefined; },
  create_osd_overlay() { return { update() {}, remove() {} }; },
  get_property(name, fallback) { return properties[name] ?? fallback; },
  get_property_native(name, fallback) { return properties[name] ?? fallback; },
  get_property_bool(name, fallback) { return properties[name] ?? fallback; },
  get_property_number(name, fallback) { return properties[name] ?? fallback; },
  set_property(name, value) { properties[name] = value; },
  set_property_bool(name, value) { properties[name] = value; },
  set_property_native(name, value) { properties[name] = value; },
  observe_property(name, type, callback) { observers[name] = callback; },
  register_script_message(name, callback) { messages[name] = callback; },
  register_event(name, callback) { events[name] = callback; },
  commandv() {},
  command_native_async(command, callback) { pending.push({ command, callback }); },
  osd_message(message) { osd.push(message); }
};
const commands = [];
mp.commandv = (...args) => commands.push(args);
const timers = [];
const context = vm.createContext({ mp, setTimeout: (fn, ms) => { timers.push(fn); return timers.length; }, clearTimeout() {},
  setInterval: (fn) => { context.tick = fn; return 1; }, clearInterval() { context.tick = null; } });
vm.runInContext(fs.readFileSync(new URL('../mpv/japanese-tube-tutor.js', import.meta.url), 'utf8'), context);
function subtitle(text) { properties['sub-text'] = text; observers['sub-text']('sub-text', text); }
subtitle('日本語'); // Kanji-only captions must work in MuJS too; no Unicode regexp ranges.
assert.equal(pending.length, 1);
const old = pending.pop();
subtitle('寿司');
const current = pending.pop();
current.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, text: '寿司', reading: 'すし', romaji: 'sushi' }) });
old.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, text: '日本語', reading: 'にほんご' }) });
assert.equal(properties['user-data/jtt-reading'].text, '寿司');
messages['jtt-save-word']();
assert.equal(pending.length, 0);
observers['user-data/jtt-hover']('', { word: '寿司', context: '寿司', meaning: 'sushi' });
properties['sub-start'] = 10; properties['sub-end'] = 13; properties['sub-delay'] = 0.5;
messages['jtt-save-word']();
const mkdir = pending.pop();
assert.deepEqual(JSON.parse(JSON.stringify(mkdir.command.args)), ['mkdir', '-p', '/home/test/Documents/JapaneseTubeTutor-Anki/media']);
mkdir.callback(true, { status: 0 });
assert.equal(commands.at(-1)[0], 'screenshot-to-file');
const ffmpeg = pending.pop();
assert.equal(ffmpeg.command.args[0], 'ffmpeg');
// Clip follows the line as shown on screen (sub-delay applied) with a little padding.
assert.equal(ffmpeg.command.args[ffmpeg.command.args.indexOf('-ss') + 1], '10.250');
assert.equal(ffmpeg.command.args[ffmpeg.command.args.indexOf('-t') + 1], '3.600');
ffmpeg.callback(true, { status: 0 });
const saved = pending.pop();
assert.match(saved.command.args.at(-1), /\/vocabulary$/);
const payload = JSON.parse(saved.command.stdin_data);
assert.match(payload.audio, /^jtt-[a-z0-9]+\.mp3$/);
assert.match(payload.image, /^jtt-[a-z0-9]+\.jpg$/);
delete payload.audio; delete payload.image;
assert.deepEqual(payload, { word: '寿司', meaning: 'sushi', context: '寿司', targetLanguage: 'en', source: '/tmp/lesson.mkv', sourceTitle: 'Lesson', timestamp: 12 });
saved.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, record: { lemma: '寿司', reading: 'すし' }, count: 1 }) });
assert.match(osd.at(-1), /Anki сохранено: 寿司 \[すし\] \+ звук и кадр/);
// Study controls: pause after the line, pause on hover with resume, persisted settings.
subtitle('寿司'); pending.length = 0;
properties.pause = false; properties['time-pos'] = 13.45;
messages['jtt-toggle-auto-pause']();
assert.equal(JSON.parse(files['/state/japanese-tube-tutor.json'])['auto-pause'], true);
context.tick();
assert.equal(properties.pause, true);
properties.pause = false; context.tick();
assert.equal(properties.pause, false, 'pauses only once per line');
messages['jtt-replay-line']();
assert.deepEqual(commands.at(-1), ['seek', '10.5', 'absolute+exact']);
messages['jtt-toggle-auto-pause']();
properties.pause = false;
messages['jtt-hover-enter']();
assert.equal(properties.pause, true);
messages['jtt-hover-leave']();
timers.pop()();
assert.equal(properties.pause, false);
properties['track-list'] = [{ id: 1, type: 'sub', lang: 'jpn' }, { id: 2, type: 'sub', lang: 'eng', title: 'Official' }];
properties.sid = 1;
messages['jtt-cycle-translation']();
assert.equal(properties['secondary-sid'], 2);
assert.equal(properties['user-data/jtt-translation-source'], 'track');
messages['jtt-cycle-translation']();
assert.equal(properties['user-data/jtt-translation-source'], 'off');
messages['jtt-cycle-translation']();
assert.equal(properties['user-data/jtt-translation-source'], 'qwen');
subtitle('');
assert.deepEqual(JSON.parse(JSON.stringify(properties['user-data/jtt-reading'])), {});
messages['jtt-save-word']();
assert.equal(pending.length, 0);
console.log('PASS: Anki save with audio clip + picture; auto-pause once per line; replay respects sub-delay; hover pause/resume; translation source Qwen/track/off; settings saved; kanji-only readings; stale subtitle replies ignored; native shared properties; selected-word save with source/time; selection cleared between subtitles.');
