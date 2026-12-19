import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

test('Cantonese methodology documents the Jyutping to IPA to Ukrainian pipeline', async () => {
  const html = await fs.readFile(path.join(root, 'cantonese-methodology.html'), 'utf8');
  assert.match(html, /<html lang="uk">/u);
  assert.match(html, /Гонконгська кантонська/u);
  assert.match(html, /Jyutping/u);
  assert.match(html, /IPA/u);
  assert.match(html, /IPA-ключован/u);
  assert.match(html, /тон/u);
  assert.match(html, /сегментаці.{0,20}слів/u);
  assert.match(html, /IPA gold/u);
  assert.match(html, /Content-Security-Policy/u);
});

test('legacy Mandarin methodology remains explicitly scoped', async () => {
  const html = await fs.readFile(path.join(root, 'methodology.html'), 'utf8');
  assert.match(html, /href="\.\/mandarin\.html"/u);
  assert.match(html, /Кірносова—Цісар/u);
  assert.match(html, /zh-in-ua\.csv/u);
  assert.match(html, /мандаринськ/u);
});

test('Cantonese root, browser runtime, Vite and release checks are aligned', async () => {
  const index = await fs.readFile(path.join(root, 'index.html'), 'utf8');
  const vite = await fs.readFile(path.join(root, 'vite.config.js'), 'utf8');
  const releaseCheck = await fs.readFile(path.join(root, 'scripts/release-check.mjs'), 'utf8');
  const pythonProject = await fs.readFile(path.join(root, 'python/pyproject.toml'), 'utf8');
  const packageJson = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
  assert.match(index, /Кантонська/u);
  assert.match(index, /ГОНКОНГ · УКРАЇНСЬКА/u);
  assert.match(index, /cantonese-identity\.css/u);
  assert.match(index, /Jyutping/u);
  assert.match(index, /src\/cantonese\/text-ui\.js/u);
  assert.doesNotMatch(index, /Hanyu Pinyin|pinyin-pro|Кірносова/u);
  assert.deepEqual(packageJson.dependencies, { 'to-jyutping': '3.1.1' });
  assert.ok(!Object.keys(packageJson.devDependencies ?? {}).some((name) => /pinyin|mandarin|pypinyin/iu.test(name)), 'Cantonese development dependencies must not install Mandarin engines or datasets');
  assert.match(vite, /cantoneseMethodology: 'cantonese-methodology\.html'/u);
  assert.match(releaseCheck, /cantonese-methodology\.html/u);
  assert.match(releaseCheck, /src\/cantonese\/text-converter\.js/u);
  assert.match(pythonProject, /name = "cantonese-ukrainian-transcription"/u);
  assert.match(pythonProject, /cantonese-ukrainian = "cantonese_ukrainian\.cli:main"/u);
});

test('legacy Mandarin methodology examples match the quarantined CSV', async () => {
  const html = await fs.readFile(path.join(root, 'methodology.html'), 'utf8');
  const csv = await fs.readFile(path.join(root, 'zh-in-ua.csv'), 'utf8');
  for (const row of [
    ['chong', 'чун', 'чон', 'чун'], ['chuo', 'чуо', 'чво', 'чо'],
    ['ji', 'цзі', 'дзі', 'цзі'], ['jia', 'цзя', 'дзя', 'цзя'],
    ['jie', 'цзє', 'дзє', 'цзє'], ['ou', 'оу', 'ов', 'оу'],
    ['chou', 'чоу', 'чов', 'чоу'], ['dou', 'доу', 'дов', 'доу'],
    ['duo', 'дуо', 'дво', 'до'], ['shuo', 'шуо', 'шво', 'шо'],
    ['bie', "б'є", "б'є", 'бє'], ['mie', "м'є", "м'є", 'мє'], ['pie', "п'є", "п'є", 'пє'],
  ]) {
    const [pinyin, kirnosova, tsisar, nanu] = row;
    assert.ok(csv.includes(pinyin + ';' + kirnosova + ';' + tsisar + ';' + nanu), 'legacy CSV row missing for ' + pinyin);
    assert.ok(html.includes(pinyin), 'legacy methodology example missing for ' + pinyin);
    assert.ok(html.includes(kirnosova) && html.includes(tsisar) && html.includes(nanu), 'legacy Ukrainian example missing for ' + pinyin);
  }
});
