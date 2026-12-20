import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (name) => fs.readFile(path.join(root, name), 'utf8');

test('Cantonese homepage explains the task in plain, specific Ukrainian', async () => {
  const html = await read('index.html');
  assert.match(html, /Введіть або вставте текст гонконгською кантонською/u);
  assert.match(html, /широку IPA-транскрипцію/u);
  assert.match(html, /експериментальн.{0,30}українськ/u);
  assert.doesNotMatch(html, /Три прозорі кроки/u);
  assert.doesNotMatch(html, /практичної пропозиції/u);
});

test('public methodology explains the pipeline without internal benchmark jargon', async () => {
  const html = await read('cantonese-methodology.html');
  assert.match(html, /ToJyutping/u);
  assert.match(html, /широк.{0,30}IPA/u);
  assert.match(html, /Українська практична транскрипція/u);
  assert.match(html, /еталонн.{0,40}набір/iu);
  assert.doesNotMatch(html, /IPA gold/u);
  assert.doesNotMatch(html, /українськ.{0,30}пропозиці/u);
});

test('public copy distinguishes Cantonese from Mandarin without leading with a negative claim', async () => {
  const html = await read('cantonese-methodology.html');
  assert.match(html, /кантонський текст не слід читати за правилами мандаринської/iu);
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
  assert.match(html, /зміни тону під час мовлення/iu);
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
    assert.match(html, /кантонськ/u);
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


test('homepage tells first-time readers this is transcription, not translation', async () => {
  const html = await read('index.html');
  assert.match(html, /Гонконгська кантонська → Jyutping → IPA → українська/u);
  assert.match(html, /Введіть або вставте текст гонконгською кантонською/u);
  assert.match(html, /не переклад/u);
  assert.match(html, /локально у вашому браузері/u);
  assert.match(html, /href="\.\/cantonese-guide\.html"/u);
  assert.match(html, /Посібник/u);
  assert.match(html, /Як це працює/u);
});

test('homepage explains the distinct role of each output and diagnostic status', async () => {
  const html = await read('index.html');
  assert.match(html, /романізаці.{0,80}не IPA/iu);
  assert.match(html, /широк.{0,50}фонетичн/iu);
  assert.match(html, /експериментальн.{0,80}українськ/iu);
  assert.match(html, /статус.{0,100}не оцінка ймовірності правильності/iu);
});

test('methodology distinguishes LSHK romanization from the selected IPA convention', async () => {
  const html = await read('cantonese-methodology.html');
  assert.match(html, /Jyutping — схема романізації/u);
  assert.match(html, /PyCantonese 5\.0\.0/u);
  assert.match(html, /не офіційн.{0,30}IPA-таблиц.{0,30}LSHK/u);
  assert.match(html, /LINGUISTIC-EVIDENCE-CROSSCHECK/u);
});

test('user guide gives a plain-language task description and explains IPA provenance', async () => {
  const guide = await read('docs/USER-GUIDE.md');
  assert.match(guide, /не перекладає значення/u);
  assert.match(guide, /Jyutping.{0,100}романізаці/u);
  assert.match(guide, /PyCantonese 5\.0\.0/u);
  assert.match(guide, /не офіційна IPA-таблиця LSHK/u);
  assert.match(guide, /локально в браузері/u);
});

test('README opening sets the right expectation for users', async () => {
  const readme = await read('README.md');
  assert.match(readme, /не перекладає значення/u);
  assert.match(readme, /транскрибує вимову/u);
});


test('first-party guide is a built public route and covers the main user questions', async () => {
  const guide = await read('cantonese-guide.html');
  const vite = await read('vite.config.js');
  assert.match(vite, /cantoneseGuide: 'cantonese-guide\.html'/u);
  assert.match(guide, /Як користуватися/u);
  assert.match(guide, /не перекладає значення/u);
  assert.match(guide, /Jyutping — романізація/u);
  assert.match(guide, /PyCantonese 5\.0\.0/u);
  assert.match(guide, /експериментальне наближення/iu);
  assert.match(guide, /Текст залишається у браузері/u);
});
