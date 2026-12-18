import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { transcribeCantoneseText } from '../src/cantonese/text-converter.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const shared = JSON.parse(await readFile(new URL('../python/tests/fixtures/cantonese-common-jyutping.json', import.meta.url), 'utf8'));

test('JavaScript and Python agree on Cantonese Jyutping, IPA and Ukrainian smoke output', () => {
  const js = transcribeCantoneseText(shared.text);
  const result = spawnSync('python', ['-m', 'cantonese_ukrainian.cli', '--json', shared.text], {
    cwd: root,
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr);
  const py = JSON.parse(result.stdout);

  assert.equal(js.source, shared.text);
  assert.equal(py.source, shared.text);
  assert.deepEqual(js.tokens.map(token => token.jyutping[0]), shared.jyutping);
  assert.deepEqual(py.tokens.map(token => token.jyutping[0]), shared.jyutping);
  assert.equal(py.jyutping, js.jyutping);
  assert.equal(py.ipa, js.ipa);
  assert.equal(py.ukrainian, js.ukrainian);
  assert.equal(py.pipeline, js.pipeline);
  assert.match(shared.scope, /not independent pronunciation gold/u);
});

test('Python CLI retains Cantonese source spans and typed tone metadata', () => {
  const result = spawnSync('python', ['-m', 'cantonese_ukrainian.cli', '--json', shared.text], {
    cwd: root,
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr);
  const py = JSON.parse(result.stdout);
  assert.equal(py.tokens.length, Array.from(shared.text).length);
  assert.equal(py.tokens[0].source, Array.from(shared.text)[0]);
  assert.equal(py.tokens[0].codePointStart, 0);
  assert.equal(py.tokens[0].codePointEnd, 1);
  assert.ok(py.tokens[0].lexicalTones.length > 0);
  assert.ok(py.tokens[0].toneContours.length > 0);
});
