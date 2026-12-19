import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const overlays = [];
const properties = { 'osd-dimensions': { w: 1280, h: 720 }, 'sub-font-size': 40, 'sub-text': '', 'sub-visibility': true, path: '/tmp/lesson.mkv', 'media-title': 'Lesson', 'time-pos': 12 };
const observers = {}, messages = {}, events = {}, pending = [], osd = [];
const files = {}, bindings = {};
const mp = {
  options: { read_options() {} },
  utils: {
    read_file(path) { if (!(path in files)) throw new Error('missing'); return files[path]; },
    write_file(path, text) { files[path.replace(/^file:\/\//, '')] = text; },
    file_info(path) { return path.endsWith('.jpg') ? { is_file: true } : undefined; },
    join_path(a, b) { return b.startsWith('/') ? b : a + '/' + b; }
  },
  command_native(args) { return args[0] === 'expand-path' ? args[1].replace('~~state', '/state').replace('~', '/home/test') : undefined; },
  // libass stand-in: every character is 20 px wide, ink from y=10 to y=50.
  create_osd_overlay() {
    const overlay = { update() {
      overlays.push(overlay);
      if (!overlay.compute_bounds) return undefined;
      const text = overlay.data.replace(/\{[^}]*\}/g, '');
      return { x0: 0, x1: text.length * 20, y0: 10, y1: 50 };
    }, remove() {} };
    return overlay;
  },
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
  osd_message(message) { osd.push(message); },
  add_forced_key_binding(key, name, callback) { bindings[name] = { key, callback }; },
  remove_key_binding(name) { delete bindings[name]; }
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
current.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, text: '寿司', reading: 'すし', romaji: 'sushi',
  lines: [{ text: '寿司', tokens: [{ surface: '寿司', reading: 'すし', word: true, pos: '名詞', lemma: '寿司' }] }] }) });
old.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, text: '日本語', reading: 'にほんご' }) });
assert.equal(properties['user-data/jtt-reading'].text, '寿司');
messages['jtt-save-word']();
assert.equal(pending.length, 0);
// New renderer: one text run for the line, furigana centred over the kanji, hover via mouse-pos.
observers['user-data/jtt-interactive']('', true);
while (timers.length) timers.shift()();
const drawn = overlays.filter((overlay) => !overlay.compute_bounds).at(-1).data;
assert.match(drawn, /\\fnNoto Sans CJK JP Medium\\fs40[^}]*\}寿司/);
assert.match(drawn, /\\an7\\pos\(620,\d+\)[^}]*\}すし/, 'furigana centred over the 40 px wide word');
properties.pause = false;
observers['mouse-pos']('', { x: 630, y: 660, hover: true });
assert.equal(properties.pause, true, 'hovering a word pauses');
const lookup = pending.pop();
assert.match(lookup.command.args.at(-1), /\/lookup$/);
lookup.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, lemma: '寿司', reading: 'すし', meanings: ['sushi'] }) });
while (timers.length) timers.shift()();
assert.match(overlays.at(-1).data, /Dictionary: sushi/);
pending.length = 0;
properties['sub-start'] = 10; properties['sub-end'] = 13; properties['sub-delay'] = 0.5; properties['time-pos'] = 12;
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
// 0.11: the line translation is hidden until the 訳 button (or Ctrl+↑) asks for it, for that line only.
pending.length = 0;
const lastView = () => overlays.filter((overlay) => !overlay.compute_bounds && /寿司/.test(overlay.data || '')).at(-1).data;
while (timers.length) timers.shift()();
assert.match(lastView(), /\}訳$/m, 'the 訳 button is drawn after the line');
assert.equal(pending.length, 0, 'no line translation is requested until asked');
// Line 寿司 is 40 px wide and centred at 620..660; the button starts ~14 px after it.
properties.pause = false;
observers['mouse-pos']('', { x: 690, y: 675, hover: true });
assert.ok(bindings['jtt-translation-click'], 'a click binding exists only while over the button');
assert.equal(properties.pause, true, 'hovering the button pauses like a word');
bindings['jtt-translation-click'].callback();
while (timers.length) timers.shift()();
assert.match(lastView(), /Qwen is translating|Qwen переводит/);
pending.shift().callback(true, { status: 0 }); // systemctl start
const lineRequest = pending.shift();
assert.match(JSON.parse(lineRequest.command.stdin_data).messages[0].content, /natural translation of the complete line/);
lineRequest.callback(true, { status: 0, stdout: JSON.stringify({ choices: [{ message: { content: 'Sushi.' } }] }) });
while (timers.length) timers.shift()();
assert.match(lastView(), /\}Sushi\.$/m);
observers['mouse-pos']('', { x: 5, y: 5, hover: true });
assert.equal(bindings['jtt-translation-click'], undefined);
messages['jtt-toggle-line-translation']();
while (timers.length) timers.shift()();
assert.doesNotMatch(lastView(), /Sushi/, 'Ctrl+↑ hides it again');
messages['jtt-toggle-line-translation']();
while (timers.length) timers.shift()();
assert.match(lastView(), /Sushi/, 'cached translation comes back instantly');
subtitle('寿司\n寿司'); subtitle('寿司');
while (timers.length) timers.shift()();
assert.doesNotMatch(lastView(), /Sushi/, 'a new line starts hidden again');
messages['jtt-toggle-translation-always']();
while (timers.length) timers.shift()();
assert.match(lastView(), /Sushi/, 'Alt+Shift+V shows it under every line');
assert.equal(JSON.parse(files['/state/japanese-tube-tutor.json']).translationAlways, true);
messages['jtt-toggle-translation-always']();
pending.length = 0;
// 0.12: Ctrl+↓ just after a line ended replays that line, not the one that has just appeared.
properties['sub-start'] = 10; properties['sub-end'] = 13; properties['sub-delay'] = 0.5; properties['time-pos'] = 12;
subtitle('寿司は？'); pending.length = 0;
properties['sub-start'] = 13.6; properties['sub-end'] = 16; properties['time-pos'] = 14.3;
subtitle('寿司だ'); pending.length = 0;
messages['jtt-replay-line']();
assert.deepEqual(commands.at(-1), ['seek', '10.5', 'absolute+exact'], 'previous line ended 0.8 s ago');
properties['time-pos'] = 15.2;
messages['jtt-replay-line']();
assert.deepEqual(commands.at(-1), ['seek', '14.1', 'absolute+exact'], 'later: the line on screen');
delete properties['sub-start']; delete properties['sub-end']; properties['time-pos'] = 17;
subtitle(''); pending.length = 0;
messages['jtt-replay-line']();
assert.deepEqual(commands.at(-1), ['seek', '14.1', 'absolute+exact'], 'between lines: the last line heard');
// Story context: the Japanese file and an English reference track go to the bridge; the line is
// translated with what was said before it and the English line of the same moment.
properties['working-directory'] = '/tmp';
properties['track-list'] = [{ id: 1, type: 'sub', lang: 'jpn', external: true, 'external-filename': 'lesson.ja.srt', codec: 'subrip' },
  { id: 2, type: 'sub', lang: 'rus', 'ff-index': 2, codec: 'ass' }, { id: 3, type: 'sub', lang: 'eng', 'ff-index': 3, codec: 'ass', title: 'Official' },
  { id: 4, type: 'sub', lang: 'eng', 'ff-index': 4, codec: 'hdmv_pgs_subtitle' }];
properties.sid = 1;
observers.sid('', 1);
while (timers.length) timers.shift()();
const open = pending.pop();
assert.match(open.command.args.at(-1), /\/context\/open$/);
assert.deepEqual(JSON.parse(open.command.stdin_data), { path: '/tmp/lesson.ja.srt', track: -1, referencePath: '/tmp/lesson.mkv',
  referenceTrack: 3, referenceName: 'ENG Official' });
open.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, key: 'k1' }) });
properties['sub-start'] = 20; properties['sub-end'] = 22; properties['time-pos'] = 20.5;
subtitle('寿司');
const at = pending.find((item) => /\/context\/at$/.test(item.command.args.at(-1)));
assert.deepEqual(JSON.parse(at.command.stdin_data), { key: 'k1', time: 20, line: '寿司', delay: 0.5 });
at.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, summary: 'Jolyne is in prison.', previous: ['雨だ…'],
  names: [{ ja: '徐倫', reading: 'じょりん', en: 'Jolyne', kind: 'character' }], reference: 'Sushi!', referenceName: 'ENG Official',
  analysed: 600, duration: 1400, complete: false }) });
pending.length = 0;
messages['jtt-toggle-line-translation']();
while (timers.length) timers.shift()();
pending.shift().callback(true, { status: 0 }); // systemctl start
const withStory = JSON.parse(pending.shift().command.stdin_data);
assert.equal(withStory.id_slot, 0, 'interactive requests never wait for the background analysis');
assert.match(withStory.messages[0].content, /reference_translation/);
assert.deepEqual(JSON.parse(withStory.messages[1].content), { dialogue: '寿司', story_so_far: 'Jolyne is in prison.',
  names: ['徐倫【じょりん】 = Jolyne (character)'], previous_lines: ['雨だ…'], reference_translation: 'Sushi!' });
pending.length = 0;
messages['jtt-help']();
const fresh = pending.find((item) => /\/context\/at$/.test(item.command.args.at(-1)));
assert.ok(fresh, 'the help panel asks for fresh analysis progress');
fresh.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, analysed: 600, duration: 1400, complete: false, referenceName: 'ENG Official' }) });
assert.match(overlays.at(-1).data, /разобрано 10 из 23 мин · сверка: ENG Official/);
pending.length = 0;
subtitle('');
assert.deepEqual(JSON.parse(JSON.stringify(properties['user-data/jtt-reading'])), {});
messages['jtt-save-word']();
assert.equal(pending.length, 0);
console.log('PASS: single-run line rendering with centred furigana; hover via mouse-pos pauses and shows the dictionary card; Anki save with audio clip + picture; auto-pause once per line; replay respects sub-delay; hover pause/resume; translation source Qwen/track/off; line translation only on 訳 click / Ctrl+↑ for that line, Alt+Shift+V for every line; Ctrl+↓ replays the line that ended up to 1 s ago; story context (summary, names, previous lines, English reference line) sent with Qwen requests on slot 0; settings saved; kanji-only readings; stale subtitle replies ignored; native shared properties; selected-word save with source/time; selection cleared between subtitles.');
