import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const [sourceNotice, publicNotice, indexHtml, cantoneseHtml] = await Promise.all([
  read('../THIRD_PARTY_NOTICES.md'),
  read('../public/THIRD_PARTY_NOTICES.md'),
  read('../index.html'),
  read('../cantonese.html'),
]);

assert.equal(
  publicNotice,
  sourceNotice,
  'public/THIRD_PARTY_NOTICES.md must exactly match the repository-root notice',
);
assert.ok(indexHtml.includes('./THIRD_PARTY_NOTICES.md'), 'main page must link to third-party notices');
assert.ok(cantoneseHtml.includes('./THIRD_PARTY_NOTICES.md'), 'Cantonese page must link to third-party notices');

for (const required of ['BSD 2-Clause License', 'CC BY 4.0', 'Apache-2.0']) {
  assert.ok(sourceNotice.includes(required), `third-party notice is missing: ${required}`);
}

try {
  const builtNotice = await read('../dist/THIRD_PARTY_NOTICES.md');
  assert.equal(
    builtNotice,
    sourceNotice,
    'the production bundle must contain the complete third-party notice',
  );
  console.log('Third-party notices are synchronized, linked from both pages, and present in the production bundle.');
} catch (error) {
  if (error?.code !== 'ENOENT') throw error;
  console.log('Third-party notices are synchronized and linked; production-bundle check will run after build.');
}
