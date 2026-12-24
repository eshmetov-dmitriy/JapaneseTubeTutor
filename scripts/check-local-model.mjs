import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const context = vm.createContext({
  chrome: { runtime: { onMessage: { addListener() {} }, getURL: name => 'file://' + root + '/extension/' + name } },
  fetch: async (url, options) => {
    if (String(url).startsWith('file:')) return new Response(await fs.readFile(new URL(url)));
    if (!String(url).startsWith('http://127.0.0.1:18139/')) throw new Error('Testing local model without external translation hints');
    return fetch(url, options);
  },
  Response, URL, AbortController, setTimeout, clearTimeout
});
vm.runInContext(await fs.readFile(path.join(root, 'extension/background.js'), 'utf8'), context);
const results = [];
for (const [selected, targetLanguage] of [['食べる', 'en'], ['вся реплика', 'en'], ['вся реплика', 'ru']]) {
  const start = Date.now();
  const result = await vm.runInContext(`explainWithModel(${JSON.stringify({
    selected, targetLanguage, current: '今日は友達と寿司を食べる。', before: ['今日は何をするの？'], after: ['楽しみです。']
  })})`, context);
  assert.equal(result.modelError, false, result.text);
  assert.equal(result.targetLanguage, targetLanguage);
  assert.match(result.text, targetLanguage === 'en' ? /[A-Za-z]{5}/ : /[А-Яа-яЁё]{5}/);
  if (targetLanguage === 'en') assert.doesNotMatch(result.text, /[А-Яа-яЁё]{3}/);
  results.push({ selected, targetLanguage, seconds: (Date.now() - start) / 1000, text: result.text });
}
await fs.mkdir(path.join(root, 'runtime/updates'), { recursive: true });
await fs.writeFile(path.join(root, 'runtime/updates/model-check.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
