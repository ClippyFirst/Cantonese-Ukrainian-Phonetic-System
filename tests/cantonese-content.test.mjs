import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (name) => fs.readFile(path.join(root, name), 'utf8');

test('Cantonese homepage explains the task in plain, specific Ukrainian', async () => {
  const html = await read('index.html');
  assert.match(html, /Введи або встав кантонський текст/u);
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
  assert.match(html, /еталонн.{0,40}набор/iu);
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

test('methodology avoids unexplained syllable jargon and makes tone-sandhi limits explicit', async () => {
  const html = await read('cantonese-methodology.html');
  assert.match(html, /кінцеву частину складу/u);
  assert.match(html, /зміни тону під час мовлення/u);
  assert.doesNotMatch(html, /фіналь/u);
});

test('user guide uses current Ukrainian terminology and owner-selected aspiration marker', async () => {
  const guide = await read('docs/USER-GUIDE.md');
  assert.match(guide, /українська практична транскрипція/u);
  assert.match(guide, /апостроф/u);
  assert.match(guide, /сандхі/u);
  assert.doesNotMatch(guide, /українську пропозиці/u);
  assert.doesNotMatch(guide, /IPA gold/u);
});

test('technical token table uses reader-facing Ukrainian labels', async () => {
  const html = await read('index.html');
  assert.match(html, /Позиції в кодових точках/u);
  assert.match(html, /Позиції UTF-16/u);
  assert.doesNotMatch(html, /Code-point span|UTF-16 span/u);
});


test('legacy Mandarin routes identify themselves as archived and point to the active product', async () => {
  const app = await read('mandarin.html');
  const methodology = await read('methodology.html');
  for (const html of [app, methodology]) {
    assert.match(html, /name="robots" content="noindex,follow"/u);
    assert.match(html, /Архівн.{0,50}матеріал|Архівн.{0,50}довідка/u);
    assert.match(html, /href="\.\/index\.html"/u);
    assert.match(html, /поточного кантонського/u);
  }
  assert.match(app, /не входить до поточної збірки/u);
  assert.match(methodology, /не є методикою кантонського конвертера/u);
});

test('documentation index and README make the active Cantonese entry points easy to find', async () => {
  const index = await read('docs/INDEX.md');
  const readme = await read('README.md');
  assert.match(index, /Правила української практичної транскрипції/u);
  assert.doesNotMatch(index, /Українська практична пропозиція/u);
  assert.match(readme, /Посібник користувача/u);
  assert.match(readme, /Повний індекс документації/u);
  assert.match(readme, /збережені лише як історичний матеріал/u);
});

test('content skill uses valid Markdown and covers all public page classes', async () => {
  const skill = await read('.agents/skills/cantonese-content/SKILL.md');
  assert.doesNotMatch(skill, /\\\\n\\\\n/u);
  assert.match(skill, /compatibility aliases/u);
  assert.match(skill, /legacy pages/u);
  assert.match(skill, /page metadata/u);
});
