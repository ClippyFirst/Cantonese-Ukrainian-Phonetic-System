import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (name) => fs.readFile(path.join(root, name), 'utf8');

test('Cantonese homepage explains the task in plain, specific Ukrainian', async () => {
  const html = await read('index.html');
  assert.match(html, /Встав текст гонконгською кантонською/u);
  assert.match(html, /широку IPA-транскрипцію/u);
  assert.match(html, /експериментальн.{0,30}українськ/u);
  assert.doesNotMatch(html, /Три прозорі кроки/u);
  assert.doesNotMatch(html, /практичної пропозиції/u);
});

test('public methodology explains the pipeline without internal benchmark jargon', async () => {
  const html = await read('cantonese-methodology.html');
  assert.match(html, /Основний варіант ToJyutping/u);
  assert.match(html, /широк.{0,30}IPA/u);
  assert.match(html, /Українська практична транскрипція/u);
  assert.match(html, /еталонн.{0,40}корпус/iu);
  assert.doesNotMatch(html, /IPA gold/u);
  assert.doesNotMatch(html, /українськ.{0,30}пропозиці/u);
});

test('public copy distinguishes Cantonese from Mandarin without leading with a negative claim', async () => {
  const html = await read('cantonese-methodology.html');
  assert.match(html, /кантонський текст не слід читати за правилами мандаринської/u);
  assert.doesNotMatch(html, /Це не Pinyin-конвертер/u);
});

test('compatibility route uses the same current copy as the homepage', async () => {
  const homepage = await read('index.html');
  const compatibility = await read('cantonese.html');
  assert.equal(compatibility, homepage);
});
