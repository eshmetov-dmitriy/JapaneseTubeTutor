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
  set_property_number(name, value) { properties[name] = value; },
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
function flush() { while (timers.length) timers.shift()(); }
const endpoint = (item) => (item.command.args.at(-1).match(/\/[a-z/]+$/) || [''])[0];
const lineRequests = () => pending.filter((item) => endpoint(item) === '/line');
const word = (surface, reading, meaning, more = {}) => ({ surface, kind: 'word', parts: [[surface, reading]], reading, lemma: surface, kanji: '', pos: 'noun',
  notes: [], meaning, dictionary: '', ...more });
const text = (surface) => ({ surface, kind: 'text', parts: [[surface, '']] });
function answer(item, result) {
  const request = JSON.parse(item.command.stdin_data);
  item.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, line: request.line, rows: [[text(request.line)]], human: {}, model: '', tracks: [],
    ready: { line: false, words: false }, error: '', loading: false, ...result }) });
}
const lastView = () => overlays.filter((overlay) => !overlay.compute_bounds && overlay.data && !/Japanese Tube Tutor/.test(overlay.data)).at(-1).data;
const drawn = (data) => data.split('\n').map((event) => event.replace(/\{[^}]*\}/g, '')).join('\n');

subtitle('日本語'); // Kanji-only captions must work in MuJS too; no Unicode regexp ranges.
assert.equal(pending.length, 1);
assert.equal(endpoint(pending[0]), '/line');
const old = pending.pop();
subtitle('寿司');
const current = pending.pop();
assert.deepEqual(JSON.parse(current.command.stdin_data), { key: '', time: 0, line: '寿司', targetLanguage: 'en', delay: 0, wait: '', prepare: false, source: 'auto' });
answer(current, { rows: [[word('寿司', 'すし', '', { dictionary: 'sushi' })]] });
answer(old, { rows: [[word('日本語', 'にほんご', '')]] });
flush();
assert.match(drawn(lastView()), /^寿司$/m, 'a late answer for the previous line changes nothing');
messages['jtt-save-word']();
assert.equal(pending.length, 0);
// One text run for the line, furigana centred over the kanji, hover via mouse-pos without any mode.
assert.match(lastView(), /\\fnNoto Sans CJK JP Medium\\fs40[^}]*\}寿司/);
assert.match(lastView(), /\\an7\\pos\(620,\d+\)[^}]*\}すし/, 'furigana centred over the 40 px wide word');
properties.pause = false;
// Until Ctrl+J nothing asks for the model: no cards, no work ahead.
observers['mouse-pos']('', { x: 630, y: 660, hover: true });
assert.equal(timers.length, 0, 'no lookup before the study mode is on');
assert.equal(pending.length, 0);
messages['jtt-toggle-mode']();
const modeOn = pending.shift();
assert.equal(endpoint(modeOn), '/mode');
assert.equal(JSON.parse(modeOn.command.stdin_data).on, true);
assert.equal(JSON.parse(pending.shift().command.stdin_data).prepare, true, 'now the next lines are prepared');
flush();
observers['mouse-pos']('', { x: 5, y: 5, hover: true });
observers['mouse-pos']('', { x: 630, y: 660, hover: true });
assert.equal(properties.pause, false, 'the mouse passing over a word does not stop the video');
timers.shift()(); // it stayed
assert.equal(properties.pause, true, 'staying on a word pauses');
flush();
assert.match(drawn(lastView()), /sushi/, 'the dictionary meaning is there at once');
const meaning = lineRequests().at(-1);
assert.equal(JSON.parse(meaning.command.stdin_data).wait, 'words');
answer(meaning, { rows: [[word('寿司', 'すし', 'a sushi roll', { dictionary: 'sushi', notes: ['polite'] })]], ready: { line: false, words: true } });
flush();
assert.match(drawn(lastView()), /寿司【すし】\na sushi roll\nsushi\n• polite/, 'word, meaning in this line, dictionary, form');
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
assert.deepEqual(payload, { word: '寿司', meaning: 'a sushi roll\nsushi', context: '寿司', targetLanguage: 'en', source: '/tmp/lesson.mkv', sourceTitle: 'Lesson', timestamp: 12 });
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
// The card disappears when the mouse has left the word.
observers['mouse-pos']('', { x: 5, y: 5, hover: true });
flush();
assert.doesNotMatch(drawn(lastView()), /sushi/);

// Translation: hidden until the 訳 button (or Ctrl+↑) asks for it, for that line only. People's subtitles come first.
delete properties['sub-start']; delete properties['sub-end'];
const human = { rows: [[word('寿司', 'すし', 'sushi')]], human: { en: { text: 'Sushi time!', name: 'Fansub' } }, tracks: [{ lang: 'en', name: 'Fansub' }],
  ready: { line: false, words: true } };
subtitle('寿司だ'); answer(pending.pop(), human); flush();
pending.length = 0;
assert.match(drawn(lastView()), /^訳$/m, 'the 訳 button is drawn after the line');
assert.match(drawn(lastView()), /^語$/m, 'and the 語 button');
assert.doesNotMatch(drawn(lastView()), /Sushi time/);
const lineBefore = lastView().match(/\\pos\((\d+,\d+)\)[^}]*\}寿司/)[1];
properties.pause = false;
// The line is 40 px wide and centred at 620..660; the buttons start ~14 px after it.
observers['mouse-pos']('', { x: 690, y: 675, hover: true });
assert.ok(bindings['jtt-translation-click'], 'a click binding exists only while over the button');
assert.equal(properties.pause, true, 'hovering the button pauses like a word');
bindings['jtt-translation-click'].callback();
flush();
assert.match(drawn(lastView()), /^Sushi time!$/m);
assert.match(drawn(lastView()), /^Fansub$/m, 'whose translation it is');
assert.equal(lastView().match(/\\pos\((\d+,\d+)\)[^}]*\}寿司/)[1], lineBefore, 'the Japanese line does not move');
assert.equal(pending.length, 0, 'the model is not needed');
observers['mouse-pos']('', { x: 5, y: 5, hover: true });
assert.equal(bindings['jtt-translation-click'], undefined);
messages['jtt-toggle-line-translation'](); flush();
assert.doesNotMatch(drawn(lastView()), /Sushi time/, 'Ctrl+↑ hides it again');
messages['jtt-toggle-translation-always'](); flush();
assert.match(drawn(lastView()), /Sushi time/, 'Alt+Shift+V shows it under every line');
assert.equal(JSON.parse(files['/state/japanese-tube-tutor.json']).translationAlways, true);
messages['jtt-toggle-translation-always'](); flush();
// No human line: the model translates, and the box says so.
subtitle('寿司か'); answer(pending.pop(), { rows: [[word('寿司', 'すし', 'sushi')]], ready: { line: false, words: true } }); flush();
messages['jtt-toggle-line-translation'](); flush();
assert.match(drawn(lastView()), /Перевожу…/);
const asked = lineRequests().at(-1);
assert.equal(JSON.parse(asked.command.stdin_data).wait, 'line');
answer(asked, { rows: [[word('寿司', 'すし', 'sushi')]], model: 'Is it sushi?', ready: { line: true, words: true } }); flush();
assert.match(drawn(lastView()), /Is it sushi\?\nмашинный перевод/);
pending.length = 0;
subtitle('寿司\n寿司'); subtitle('寿司か'); flush();
assert.doesNotMatch(drawn(lastView()), /Is it sushi/, 'a new line starts hidden again');
messages['jtt-toggle-line-translation'](); flush();
assert.match(drawn(lastView()), /Is it sushi/, 'cached translation comes back instantly');
// A model that is not running is said so instead of waiting forever.
subtitle('寿司よ'); answer(pending.pop(), {}); flush(); pending.length = 0;
messages['jtt-toggle-line-translation'](); flush();
lineRequests().at(-1).callback(true, { status: 7 }); flush();
assert.match(drawn(lastView()), /Локальная модель недоступна/);
pending.length = 0;

// Breakdown (語 / Alt+W): every word with its reading, form and particles; the video waits.
subtitle('寿司を食べた');
answer(pending.pop(), { rows: [[word('寿司', 'すし', 'sushi'), { ...word('を', 'を', 'direct object'), kind: 'grammar' },
  word('食べた', 'たべた', 'to eat', { lemma: '食べる', notes: ['past'] })]], human: { en: { text: 'I ate sushi.', name: 'Fansub' } }, ready: { line: false, words: true } });
flush();
properties.pause = false;
messages['jtt-toggle-breakdown'](); flush();
assert.equal(properties.pause, true);
assert.match(drawn(lastView()), /寿司\n【すし】\nsushi\nを — direct\s+object\n[^\n]*\n食べた\n【たべた】 ← 食べる\nto eat\npast/);
assert.match(drawn(lastView()), /I ate sushi\./, 'with the translation of the line');
messages['jtt-toggle-breakdown'](); flush();
assert.equal(properties.pause, false, 'closing it resumes what it paused');
assert.doesNotMatch(drawn(lastView()), /direct\s+object/);

// Alt+V: best available → model → off.
messages['jtt-cycle-translation']();
assert.match(osd.at(-1), /машинный перевод/);
assert.equal(JSON.parse(files['/state/japanese-tube-tutor.json']).translationLanguage, 'model');
messages['jtt-cycle-translation'](); flush();
assert.doesNotMatch(drawn(lastView()), /^訳$/m, 'no 訳 button when translations are off');
messages['jtt-cycle-translation']();
// A stream has no file for the bridge: an embedded track is shown through mpv's secondary subtitle.
properties['track-list'] = [{ id: 1, type: 'sub', lang: 'jpn' }, { id: 2, type: 'sub', lang: 'ger', title: 'Official' }];
properties.sid = 1;
messages['jtt-cycle-translation']();
assert.equal(properties['secondary-sid'], 2);
messages['jtt-cycle-translation'](); messages['jtt-cycle-translation'](); messages['jtt-cycle-translation']();
assert.equal(properties['secondary-sid'], 'no');
// Ctrl+J turns the mode off: the model is unloaded, people's translations stay.
pending.length = 0;
messages['jtt-toggle-mode']();
assert.deepEqual(pending.map((item) => [endpoint(item), JSON.parse(item.command.stdin_data).on]), [['/mode', false]]);
assert.equal('mode' in JSON.parse(files['/state/japanese-tube-tutor.json']), false, 'the mode is never remembered');
flush(); pending.length = 0;
observers['mouse-pos']('', { x: 620, y: 660, hover: true });
assert.equal(timers.length, 0, 'no lookup when it is off');
subtitle('寿司だよ'); answer(pending.pop(), human); flush();
messages['jtt-toggle-line-translation'](); flush();
assert.match(drawn(lastView()), /Sushi time/);
assert.equal(pending.length, 0, 'a human translation does not need the mode');
// A line nobody translated: asking for it turns the mode on.
subtitle('寿司さ'); answer(pending.pop(), { rows: [[word('寿司', 'すし', '')]] }); flush();
messages['jtt-toggle-translation-always'](); flush();
assert.equal(pending.length, 0, 'showing every translation does not start the model by itself');
messages['jtt-toggle-translation-always'](); flush();
messages['jtt-toggle-line-translation'](); flush();
assert.equal(endpoint(pending[0]), '/mode');
assert.equal(JSON.parse(lineRequests().at(-1).command.stdin_data).wait, 'line');
// A video in another language: Ctrl+J starts no model and leaves mpv-easy-translate (Ctrl+I) alone.
messages['jtt-toggle-mode'](); subtitle('Hello'); pending.length = 0;
properties['track-list'] = [{ id: 1, type: 'sub', lang: 'eng' }];
messages['jtt-toggle-mode']();
assert.equal(commands.filter((command) => command.includes('toggle-interactive-translate')).length, 0);
assert.match(fs.readFileSync(new URL('../mpv/config/input.conf', import.meta.url), 'utf8'), /^CTRL\+i script-message toggle-interactive-translate$[^]*^CTRL\+j script-message jtt-toggle-mode$/m);
assert.equal(pending.length, 0);
properties['track-list'] = [{ id: 1, type: 'sub', lang: 'jpn' }];
subtitle('寿司'); messages['jtt-toggle-mode']();
observers['mouse-pos']('', { x: 5, y: 5, hover: true });
flush(); pending.length = 0;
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
// The Japanese file and people's translations of it go to the bridge: my language first, no picture subtitles, no signs-only tracks.
properties['working-directory'] = '/tmp';
properties['track-list'] = [{ id: 1, type: 'sub', lang: 'jpn', external: true, 'external-filename': 'lesson.ja.srt', codec: 'subrip' },
  { id: 2, type: 'sub', lang: 'rus', 'ff-index': 2, codec: 'ass', title: 'Люди' }, { id: 3, type: 'sub', lang: 'eng', 'ff-index': 3, codec: 'ass', title: 'Official' },
  { id: 4, type: 'sub', lang: 'eng', 'ff-index': 4, codec: 'hdmv_pgs_subtitle' }, { id: 5, type: 'sub', lang: 'rus', 'ff-index': 5, codec: 'ass', title: 'Надписи' },
  { id: 6, type: 'sub', lang: 'fre', 'ff-index': 6, codec: 'subrip', title: 'Dedans' }, { id: 7, type: 'sub', lang: 'fr', external: true, 'external-filename': '/tmp/lesson.fr.srt', codec: 'subrip', title: 'fr.srt' }];
properties.sid = 1;
messages['jtt-cycle-language'](); flush(); pending.length = 0;
observers.sid('', 1); flush();
const open = pending.pop();
assert.equal(endpoint(open), '/context/open');
assert.deepEqual(JSON.parse(open.command.stdin_data), { path: '/tmp/lesson.ja.srt', track: -1, references: [
  { path: '/tmp/lesson.mkv', track: 2, lang: 'ru', name: 'Люди' }, { path: '/tmp/lesson.mkv', track: 3, lang: 'en', name: 'Official' },
  { path: '/tmp/lesson.fr.srt', track: -1, lang: 'fr', name: 'субтитры FR' }] }, 'a file next to the video replaces the track inside');
open.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, key: 'k1' }) });
properties['sub-start'] = 20; properties['sub-end'] = 22; properties['time-pos'] = 20.5;
subtitle('寿司');
const withKey = lineRequests().at(-1);
assert.deepEqual(JSON.parse(withKey.command.stdin_data), { key: 'k1', time: 20, line: '寿司', targetLanguage: 'ru', delay: 0.5, wait: '', prepare: true, source: 'auto' });
flush();
answer(withKey, { loading: true });
pending.length = 0; flush();
assert.equal(lineRequests().length, 1, 'asks again while the subtitle file is being read');
pending.length = 0;
messages['jtt-help']();
const fresh = pending.find((item) => endpoint(item) === '/context/at');
assert.ok(fresh, 'the help panel asks for fresh analysis progress');
fresh.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, analysed: 600, duration: 1400, complete: false, referenceName: 'Official' }) });
assert.match(overlays.at(-1).data, /разобрано 10 из 23 мин · сверка: Official/);
messages['jtt-help']();
pending.length = 0;
subtitle('');
// Between lines and with the mode off: the file still has its Russian track, the analysis waits for Ctrl+J.
messages['jtt-toggle-mode'](); pending.length = 0;
messages['jtt-help']();
pending.find((item) => endpoint(item) === '/context/at').callback(true, { status: 0, stdout: JSON.stringify({ ok: true, analysed: 0, duration: 1400,
  complete: false, error: '', tracks: [{ lang: 'ru', name: 'Люди' }] }) });
assert.match(overlays.at(-1).data, /RU Люди, иначе машинный/);
assert.match(overlays.at(-1).data, /разбор начнётся в режиме изучения \(Ctrl\+J\)/);
messages['jtt-help'](); messages['jtt-toggle-mode'](); pending.length = 0;
messages['jtt-save-word']();
assert.equal(pending.length, 0);
// After Alt+S the lines have other times: the file is opened anew, or people's translations would be lost until the next start.
properties['current-tracks/sub/external-filename'] = '/tmp/lesson.ja.srt';
messages['jtt-sync-subs']();
pending.pop().callback(true, { status: 0, stdout: JSON.stringify({ ok: true, shift: 2, reference: 'rus' }) });
assert.deepEqual(commands.at(-1), ['sub-reload']);
const again = pending.pop();
assert.equal(endpoint(again), '/context/open');
// The service that does not answer at once is asked again; an answer for a file that is not open any more is not taken.
flush();
again.callback(true, { status: 7 }); flush();
const retry = pending.pop();
assert.deepEqual([endpoint(retry), retry.command.stdin_data], ['/context/open', again.command.stdin_data]);
retry.callback(true, { status: 0, stdout: JSON.stringify({ ok: true, key: 'k2' }) });
properties['sub-start'] = 30;
subtitle('寿司');
assert.equal(JSON.parse(lineRequests().at(-1).command.stdin_data).key, 'k2');
// Tracks: "Signs & Songs" is not a translation, "Full subtitles + signs" is; one without a language has a number instead.
properties['track-list'] = [{ id: 1, type: 'sub', lang: 'jpn', external: true, 'external-filename': 'lesson.ja.srt', codec: 'subrip' },
  { id: 2, type: 'sub', lang: 'rus', 'ff-index': 2, codec: 'ass', title: 'Signs & Songs' }, { id: 3, type: 'sub', lang: 'rus', 'ff-index': 3, codec: 'ass', title: 'Full subtitles + signs' },
  { id: 4, type: 'sub', 'ff-index': 4, codec: 'ass' }, { id: 5, type: 'sub', 'ff-index': 5, codec: 'ass', title: 'Fansub' }];
pending.length = 0;
observers.sid('', 1); flush();
assert.deepEqual(JSON.parse(pending.pop().command.stdin_data).references.map((track) => [track.track, track.lang, track.name]),
  [[3, 'ru', 'Full subtitles + signs'], [4, '#4', 'субтитры #4'], [5, '#5', 'Fansub']]);

// The study mode is off. While the tracks are being read 訳 does not wake the model: people's translation is about to come.
const line = (surface, result) => { subtitle(surface); answer(lineRequests().at(-1), { rows: [[word('寿司', 'すし', '')]], ...result }); flush(); pending.length = 0; };
messages['jtt-toggle-mode'](); pending.length = 0;
line('寿司ね', { loading: true });
messages['jtt-toggle-line-translation'](); flush();
assert.match(drawn(lastView()), /Читаю субтитры…/);
assert.equal(pending.some((item) => endpoint(item) === '/mode'), false);
// (the loading answer is followed by another question about the same line)
messages['jtt-toggle-line-translation'](); flush();
subtitle('寿司な'); messages['jtt-toggle-line-translation']();
answer(lineRequests().at(-1), { rows: [[word('寿司', 'すし', '')]], human: { ru: { text: 'Суши!', name: 'Люди' } } }); flush();
assert.match(drawn(lastView()), /Суши!\nЛюди/);
assert.equal(pending.some((item) => endpoint(item) === '/mode'), false, 'it came: the model is not needed');
// Nobody has translated the line after all: now the model is asked for.
subtitle('寿司ぞ'); messages['jtt-toggle-line-translation'](); pending.splice(0, pending.length, ...lineRequests());
answer(lineRequests().at(-1), { rows: [[word('寿司', 'すし', '')]] });
assert.deepEqual(pending.filter((item) => endpoint(item) === '/mode').map((item) => JSON.parse(item.command.stdin_data).on), [true]);
messages['jtt-toggle-mode'](); flush(); pending.length = 0;
// "Translation of every line" has nothing to show for this one: 訳 asks the model instead of switching it off.
messages['jtt-toggle-translation-always']();
line('寿司さ', {});
messages['jtt-toggle-line-translation'](); flush();
assert.equal(JSON.parse(files['/state/japanese-tube-tutor.json']).translationAlways, true);
assert.equal(JSON.parse(lineRequests().at(-1).command.stdin_data).wait, 'line');
assert.match(drawn(lastView()), /Перевожу…/);
// A line that the model cannot translate is said so and not asked again and again.
answer(lineRequests().at(-1), { rows: [[word('寿司', 'すし', '')]], ready: { line: true, words: false } }); pending.length = 0; flush();
assert.match(drawn(lastView()), /Модель не справилась/);
assert.equal(lineRequests().length, 0);
messages['jtt-toggle-line-translation'](); flush();
assert.equal(JSON.parse(files['/state/japanese-tube-tutor.json']).translationAlways, false, 'and here it does switch it off');
// A stream has no file for the bridge: its own track in my language is the best there is; the model where it is silent.
Object.assign(properties, { path: 'https://example.org/v', 'track-list': [{ id: 1, type: 'sub', lang: 'jpn' }, { id: 2, type: 'sub', lang: 'eng' }, { id: 3, type: 'sub', lang: 'rus', title: 'Official' }] });
events['file-loaded'](); pending.shift().callback(true, { status: 0 });
assert.equal(properties['secondary-sid'], 3);
line('寿司は', {});
properties['secondary-sub-text'] = 'Суши — это';
messages['jtt-toggle-line-translation'](); flush();
assert.match(drawn(lastView()), /Суши — это\nRUS Official/);
properties['secondary-sub-text'] = ''; flush(); observers['secondary-sub-text'](); flush();
line('寿司も', {});
messages['jtt-toggle-line-translation'](); flush();
assert.match(drawn(lastView()), /Перевожу…/);
Object.assign(properties, { path: '/tmp/lesson.mkv' });
events['file-loaded'](); flush();

// Opening a video never starts a model; closing mpv with the mode on unloads it.
pending.length = 0; commands.length = 0;
events['file-loaded']();
assert.deepEqual(pending.map((item) => item.command.args.join(' ')), ['systemctl --user start japanese-tube-tutor-bridge.service']);
events.shutdown();
assert.equal(commands.at(-1)[0], 'run');
assert.match(commands.at(-1).at(-1), /\/mode$/);
console.log('PASS: mpv plugin');
