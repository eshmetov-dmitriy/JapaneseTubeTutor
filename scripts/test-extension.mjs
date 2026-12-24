import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
// Needs Playwright: `npm install playwright` (or set PLAYWRIGHT_MODULE to its index.mjs) and a Chromium.
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const chromiumPath = process.env.CHROMIUM_PATH || ['/usr/lib/chromium/chromium', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome']
  .find(exists);
function exists(candidate) { try { return Boolean(fsSync.statSync(candidate)); } catch (_) { return false; } }

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await fs.readFile(path.join(root, 'extension/background.js'), 'utf8');
const promptLog = [];
let offline = false;
const background = vm.createContext({
  chrome: { runtime: { onMessage: { addListener() {} }, getURL: name => 'file://' + root + '/extension/' + name } },
  fetch: async (url, options) => {
    if (String(url).startsWith('file:')) return new Response(await fs.readFile(new URL(url)));
    if (String(url).includes('translate.google.com')) throw new Error('External hint unavailable');
    if (offline) throw new Error('Local model offline');
    const request = JSON.parse(options.body);
    promptLog.push(request.messages[0].content);
    const english = request.messages[0].content.startsWith('You are');
    return Response.json({ choices: [{ message: { content: english
      ? 'EXPRESSION: 食べる\nREADING: たべる\nMEANING IN CONTEXT: to eat\nTRANSLATION: I will eat sushi.\nWHY: The non-past form describes a plan.'
      : 'ВЫРАЖЕНИЕ: 食べる\nЧТЕНИЕ: たべる\nЗНАЧЕНИЕ В КОНТЕКСТЕ: есть суши.\nПОЧЕМУ: Словарная форма.' } }] });
  },
  Response, URL, AbortController, setTimeout, clearTimeout
});
vm.runInContext(source, background);
for (const language of ['en', 'ru']) {
  const result = await vm.runInContext(`explainWithModel({selected:'食べる', current:'寿司を食べる。',targetLanguage:'${language}'})`, background);
  assert.equal(result.modelError, false);
  assert.equal(result.targetLanguage, language);
  assert.ok(result.dictionary.length);
  assert.match(result.text, language === 'en' ? /TRANSLATION:/ : /ВЫРАЖЕНИЕ:/);
}
assert.match(promptLog[0], /Write all translations and explanations in English/);
offline = true;
const fallback = await vm.runInContext("explainWithModel({selected:'食べる',current:'寿司を食べる。',targetLanguage:'en'})", background);
assert.equal(fallback.modelError, true);
assert.match(fallback.text, /to eat/);
assert.doesNotMatch(fallback.text, /[А-Яа-яЁё]{3}/);

const browser = await chromium.launch({ executablePath: chromiumPath, headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1100, height: 700 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setContent('<html><body><video></video></body></html>');
  await page.addStyleTag({ content: await fs.readFile(path.join(root, 'extension/styles.css'), 'utf8') });
  await page.evaluate(() => {
    window.testRequests = [];
    window.savedSettings = {};
    window.replyDelay = 0;
    window.readingDelay = 0;
    window.chrome = {
      storage: { local: { get(defaults, callback) { callback(defaults); }, set(settings) { Object.assign(window.savedSettings, settings); } } },
      runtime: {
        sendMessage(message, callback) {
          window.testRequests.push(message);
          if (message.type === 'jtt:health') return callback({ ok: true });
          if (message.type === 'jtt:reading') {
            const text = message.payload.text;
            const readings = { '日本語': 'にほんご', '字幕': 'じまく', '寿司': 'すし', '会話': 'かいわ' };
            const tokens = (text.match(/日本語|字幕|寿司|会話|の|\d+|\s+/g) || []).map(surface => ({ surface, reading: readings[surface] || surface, word: !/^\s+$/.test(surface) }));
            // Whole words with their dictionary meanings, as the bridge sends them since 0.13: in the language asked for.
            const dictionary = message.payload.targetLanguage === 'ru' ? 'японский язык' : 'Japanese (language)';
            const rows = window.wholeWords ? [tokens.map(({ surface, reading, word }) => word
              ? { surface, kind: 'word', parts: [[surface, reading]], reading, lemma: surface, kanji: '', pos: '', notes: ['вежливая форма'], meaning: '', dictionary }
              : { surface, kind: 'text', parts: [[surface, '']] })] : undefined;
            return setTimeout(() => callback({ ok: true, lines: [{ text, tokens }], rows }), window.readingDelay);
          }
          if (message.type === 'jtt:save-word') return callback({ ok: true, count: 1, duplicate: false });
          if (message.type === 'jtt:line' && window.modelStopped) return callback({ ok: true, rows: [[]], error: 'the local model is not running' });
          if (message.type === 'jtt:line') return callback({ ok: true, rows: [[{ surface: '日本語', kind: 'word', parts: [['日本語', 'にほんご']], reading: 'にほんご',
            lemma: '日本語', kanji: '', pos: '', notes: ['вежливая форма'], meaning: 'по-японски', dictionary: 'японский язык' }]] });
          if (message.type === 'jtt:lookup') return callback({ ok: true, lemma: message.payload.word, reading: 'にほんご', meanings: ['Japanese (language)'] });
          if (message.type === 'jtt:translate') return setTimeout(() => callback({ ok: true, text: 'Japanese subtitles' }), 0);
          if (message.type === 'jtt:captions') return callback({ ok: true, cues: Array.from({ length: 240 }, (_, i) => ({
            text: `日本語の字幕 ${i} ${i === 180 ? '寿司' : '会話'}`, startMs: i * 5000, endMs: i * 5000 + 4000, durationMs: 4000
          })) });
          if (message.type === 'jtt:explain') {
            const language = message.payload.targetLanguage;
            return setTimeout(() => callback({ ok: true, text: `${language === 'en' ? 'TRANSLATION: English' : 'ПЕРЕВОД: Русский'}\n${'A long explanation. '.repeat(180)}`,
              dictionary: [{ word: '食べる', readings: ['たべる'], russian: ['есть'], english: ['to eat'], parts: [], exact: true }] }), window.replyDelay);
          }
          callback({ ok: false });
        }
      }
    };
    window.postMessage({ source: 'japanese-tube-tutor', type: 'unused' }, '*');
  });
  await page.addScriptTag({ content: await fs.readFile(path.join(root, 'extension/content.js'), 'utf8') });
  await page.evaluate(() => window.postMessage({ source: 'japanese-tube-tutor', type: 'tracks', videoId: 'test', tracks: [
    { id: 'ja', languageCode: 'ja', name: '日本語', baseUrl: 'https://www.youtube.com/api/timedtext?test' }
  ] }, '*'));
  // 0.9.0: the panel starts collapsed; subtitles are drawn on the video.
  await page.locator('.jtt-toggle').click();
  await page.waitForFunction(() => document.querySelectorAll('.jtt-cue-row').length === 240);
  await page.waitForFunction(() => document.querySelector('.jtt-ov-line ruby rt')?.textContent === 'にほんご');
  // 0.10: the translation stays hidden until the 訳 button at the end of the line is clicked.
  assert.equal(await page.locator('.jtt-ov-translation').isHidden(), true);
  assert.equal(await page.evaluate(() => window.testRequests.some(request => request.type === 'jtt:translate')), false);
  await page.locator('.jtt-ov-reveal').click();
  await page.waitForFunction(() => document.querySelector('.jtt-ov-translation')?.textContent === 'Japanese subtitles');
  assert.ok(await page.locator('.jtt-ov-reveal').evaluate(node => node.classList.contains('jtt-ov-reveal-on')));
  assert.ok(await page.evaluate(() => document.body.classList.contains('jtt-hide-native')));
  await page.locator('.jtt-ov-word').first().hover();
  await page.waitForFunction(() => document.querySelector('.jtt-ov-card-meanings li')?.textContent === 'Japanese (language)');
  assert.equal(await page.locator('.jtt-ov-card-word').textContent(), '日本語');
  await page.locator('.jtt-ov-card-actions button', { hasText: 'Anki' }).click();
  await page.waitForFunction(() => /Сохранено/.test(document.querySelector('.jtt-ov-card-status')?.textContent || ''));
  const overlaySave = await page.evaluate(() => window.testRequests.filter(request => request.type === 'jtt:save-word').at(-1).payload);
  assert.equal(overlaySave.word, '日本語');
  assert.equal(overlaySave.meaning, 'Japanese (language)');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.jtt-ov-card').isHidden(), true);
  await page.mouse.move(5, 5);
  await page.keyboard.press('d');
  assert.ok(Math.abs(await page.locator('video').evaluate(video => video.currentTime) - 5.03) < 0.1);
  await page.keyboard.press('a');
  assert.ok(await page.locator('video').evaluate(video => video.currentTime) < 0.1);
  await page.keyboard.press('q');
  assert.equal(await page.evaluate(() => window.savedSettings.autoPause), true);
  await page.keyboard.press('q');
  await page.keyboard.press('=');
  assert.equal(await page.evaluate(() => window.savedSettings.fontScale), 1.1);
  await page.keyboard.press('-');
  // After 'a' we are on the first line again: a new line starts with the translation hidden.
  assert.equal(await page.locator('.jtt-ov-translation').isHidden(), true);
  await page.keyboard.press('e');
  await page.waitForFunction(() => document.querySelector('.jtt-ov-translation')?.textContent === 'Japanese subtitles');
  await page.keyboard.press('e');
  assert.equal(await page.locator('.jtt-ov-translation').isHidden(), true);
  await page.keyboard.press('Shift+E');
  assert.equal(await page.evaluate(() => window.savedSettings.alwaysTranslation), true);
  await page.keyboard.press('d');
  await page.waitForFunction(() => document.querySelector('.jtt-ov-translation')?.textContent === 'Japanese subtitles');
  await page.keyboard.press('Shift+E');
  assert.equal(await page.locator('.jtt-ov-translation').isHidden(), true);
  await page.keyboard.press('a');
  await page.locator('.jtt-search').focus();
  await page.keyboard.press('d');
  assert.equal(await page.locator('.jtt-search').inputValue(), 'd');
  await page.locator('.jtt-search').fill('');
  assert.equal(await page.locator('.jtt-target-language').inputValue(), 'en');
  await page.waitForFunction(() => document.querySelector('.jtt-ruby rt')?.textContent === 'にほんご');
  assert.equal(await page.locator('.jtt-ruby').first().evaluate(node => getComputedStyle(node).rubyPosition), 'over');
  await page.locator('.jtt-romaji-toggle').uncheck();
  assert.equal(await page.locator('.jtt-ruby').count(), 0);
  assert.equal(await page.evaluate(() => window.savedSettings.showRomaji), false);
  await page.locator('.jtt-romaji-toggle').check();
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.jtt-body')).overflowY), 'auto');
  await page.locator('.jtt-nearby').hover();
  await page.mouse.wheel(0, 2400);
  await page.waitForFunction(() => document.querySelector('.jtt-nearby').scrollTop > 0);
  assert.equal(await page.locator('.jtt-follow').getAttribute('aria-pressed'), 'false');
  const oldScroll = await page.locator('.jtt-nearby').evaluate(node => node.scrollTop);
  await page.evaluate(() => { document.querySelector('video').currentTime = 15; });
  await page.waitForFunction(() => document.querySelector('.jtt-cue-active')?.dataset.cueIndex === '3');
  assert.equal(await page.locator('.jtt-nearby').evaluate(node => node.scrollTop), oldScroll);
  await page.locator('.jtt-search').fill('寿司');
  assert.equal(await page.locator('.jtt-cue-row').count(), 1);
  await page.locator('.jtt-cue-row').click();
  assert.ok(Math.abs(await page.locator('video').evaluate(video => video.currentTime) - 900.03) < 0.1);
  await page.locator('.jtt-follow').click();
  assert.equal(await page.locator('.jtt-search').inputValue(), '');
  assert.equal(await page.locator('.jtt-cue-row').count(), 240);
  await page.locator('.jtt-next').click();
  assert.ok(Math.abs(await page.locator('video').evaluate(video => video.currentTime) - 905.03) < 0.1);
  await page.locator('.jtt-previous').click();
  await page.locator('.jtt-repeat').click();
  await page.evaluate(() => {
    const video = document.querySelector('video');
    Object.defineProperty(video, 'paused', { configurable: true, get: () => false });
    video.currentTime = 904.1;
  });
  await page.waitForFunction(() => document.querySelector('video').currentTime === 900);
  await page.locator('.jtt-repeat').click();
  await page.evaluate(() => { delete document.querySelector('video').paused; });
  await page.locator('.jtt-explain-line').click();
  await page.waitForFunction(() => document.querySelector('.jtt-answer-text').textContent.startsWith('TRANSLATION:'));
  assert.equal(await page.locator('.jtt-meaning-list li').first().textContent(), 'to eat');
  assert.equal(await page.locator('.jtt-save-word').isDisabled(), true);
  await page.locator('.jtt-current-text .jtt-word').first().click();
  await page.waitForFunction(() => !document.querySelector('.jtt-answer-text').classList.contains('jtt-loading'));
  await page.locator('.jtt-save-word').click();
  assert.match(await page.locator('.jtt-save-status').textContent(), /Сохранено/);
  const saved = await page.evaluate(() => window.testRequests.filter(request => request.type === 'jtt:save-word').at(-1).payload);
  assert.equal(saved.targetLanguage, 'en');
  assert.equal(saved.context, '日本語の字幕 180 寿司');
  assert.equal(saved.timestamp, 900);
  assert.equal(saved.meaning, 'to eat');
  assert.match(await page.locator('.jtt-translate-link').getAttribute('href'), /tl=en/);
  await page.locator('.jtt-body').evaluate(node => { node.scrollTop = node.scrollHeight; });
  const overflow = await page.locator('.jtt-body').evaluate(node => ({ top: node.scrollTop, total: node.scrollHeight, height: node.clientHeight }));
  assert.ok(overflow.top > 500 && overflow.total > overflow.height);
  await page.locator('.jtt-target-language').selectOption('ru');
  await page.waitForFunction(() => document.querySelector('.jtt-answer-text').textContent.startsWith('ПЕРЕВОД:'));
  assert.equal(await page.evaluate(() => window.savedSettings.targetLanguage), 'ru');
  assert.equal(await page.locator('.jtt-meaning-list li').first().textContent(), 'есть');
  // A response from the previous language must not overwrite the newest request.
  await page.evaluate(() => { window.replyDelay = 500; });
  await page.locator('.jtt-explain-line').click();
  await page.evaluate(() => { window.replyDelay = 0; });
  await page.locator('.jtt-target-language').selectOption('en');
  await page.waitForFunction(() => document.querySelector('.jtt-answer-text').textContent.startsWith('TRANSLATION:'));
  await page.waitForTimeout(650);
  assert.match(await page.locator('.jtt-answer-text').textContent(), /^TRANSLATION:/);
  // 0.13: whole words; the card shows the meaning in this line, the dictionary and the form.
  await page.evaluate(() => { window.wholeWords = true; const video = document.querySelector('video'); video.currentTime = 1100.5; });
  await page.waitForFunction(() => /220/.test(document.querySelector('.jtt-ov-line')?.textContent || '') && document.querySelector('.jtt-ov-line ruby'));
  await page.evaluate(() => document.querySelector('.jtt-ov-word').dispatchEvent(new MouseEvent('mouseenter')));
  await page.waitForFunction(() => document.querySelector('.jtt-ov-card-here')?.textContent === 'по-японски');
  assert.deepEqual(await page.locator('.jtt-ov-card-meanings li').allTextContents(), ['по-японски', 'японский язык', 'вежливая форма']);
  const askedLine = await page.evaluate(() => window.testRequests.filter(request => request.type === 'jtt:line').at(-1).payload);
  assert.match(askedLine.line, /^日本語の字幕 220/);
  await page.evaluate(() => [...document.querySelectorAll('.jtt-ov-card-actions button')].find(node => /Anki/.test(node.textContent)).click());
  assert.equal(await page.evaluate(() => window.testRequests.filter(request => request.type === 'jtt:save-word').at(-1).payload.meaning), 'по-японски\nяпонский язык');
  // Another language: the words of the line on the screen come anew, not from the memory of the previous language.
  const dictionaryOf = async (language) => {
    await page.locator('.jtt-target-language').selectOption(language);
    assert.equal(await page.locator('.jtt-ov-card').isHidden(), true, 'the open card was in the other language');
    await page.waitForFunction(() => document.querySelector('.jtt-ov-line ruby'));
    await page.evaluate(() => document.querySelector('.jtt-ov-word').dispatchEvent(new MouseEvent('mouseenter')));
    await page.waitForFunction(() => document.querySelector('.jtt-ov-card-meanings li:last-child')?.textContent.startsWith('Значение именно здесь'));
    return page.locator('.jtt-ov-card-meanings li').allTextContents();
  };
  // The model is started from the application menu only: without it the card has the dictionary and says so.
  await page.evaluate(() => { window.modelStopped = true; });
  assert.deepEqual((await dictionaryOf('ru')).slice(0, 2), ['японский язык', 'вежливая форма']);
  assert.deepEqual((await dictionaryOf('en')).slice(0, 2), ['Japanese (language)', 'вежливая форма']);
  await page.setViewportSize({ width: 430, height: 540 });
  assert.ok(await page.locator('.jtt-body').evaluate(node => node.clientHeight > 0 && node.scrollHeight > node.clientHeight));
  await fs.mkdir(path.join(root, 'runtime/updates'), { recursive: true });
  const screenshot = path.join(root, 'runtime/updates/extension-0.9.0-test.png');
  await page.locator('.jtt-body').evaluate(node => { node.scrollTop = 0; });
  await page.screenshot({ path: screenshot });
  assert.deepEqual(errors, []);
  console.log('PASS: on-video subtitles with furigana, hover card, Anki from the card, translation only on 訳 / E for that line and Shift+E for every line, A/D/Q/=/- shortcuts (not while typing); hiragana furigana above kanji; furigana preference; Anki save with context/time/meaning; EN/RU prompts and offline fallback; 240-cue transcript; manual scroll; search/seek; previous/next/repeat; language persistence; long-answer scroll; stale-response protection; narrow viewport.');
  console.log('Screenshot:', screenshot);
} finally {
  await browser.close();
}
