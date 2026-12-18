import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const [sourceNotice, publicNotice] = await Promise.all([
  readFile(new URL('../THIRD_PARTY_NOTICES.md', import.meta.url), 'utf8'),
  readFile(new URL('../public/THIRD_PARTY_NOTICES.md', import.meta.url), 'utf8'),
]);

assert.equal(
  publicNotice,
  sourceNotice,
  'public/THIRD_PARTY_NOTICES.md must exactly match the repository-root notice',
);

for (const required of ['BSD 2-Clause License', 'CC BY 4.0', 'Apache-2.0']) {
  assert.ok(sourceNotice.includes(required), `third-party notice is missing: ${required}`);
}

console.log('Third-party notices are synchronized and include the identified upstream licenses.');
