import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const srcRoot = path.join(root, 'src');
const packageJson = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
if (!packageJson.dependencies?.['to-jyutping']) throw new Error('Release check failed: Cantonese ToJyutping runtime dependency is missing.');
for (const legacyDependency of ['pinyin-pro', '@pinyin-pro/data', 'pypinyin']) {
  if (packageJson.dependencies?.[legacyDependency] || packageJson.devDependencies?.[legacyDependency]) {
    throw new Error(`Release check failed: legacy Mandarin dependency ${legacyDependency} must not be installed by the Cantonese project.`);
  }
}

const index = await fs.readFile(path.join(root, 'index.html'), 'utf8');
const methodology = await fs.readFile(path.join(root, 'methodology.html'), 'utf8');
const cantonese = await fs.readFile(path.join(root, 'cantonese.html'), 'utf8');
const mandarin = await fs.readFile(path.join(root, 'mandarin.html'), 'utf8');
const cantoneseMethodology = await fs.readFile(path.join(root, 'cantonese-methodology.html'), 'utf8');
const sourceFiles = [];

async function collect(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await collect(full);
    else if (/\.(js|css|html)$/u.test(entry.name)) sourceFiles.push(await fs.readFile(full, 'utf8'));
  }
}
await collect(srcRoot);
sourceFiles.push(index, methodology, cantonese, mandarin, cantoneseMethodology);
const source = sourceFiles.join('\n');
const forbidden = [/\bfetch\s*\(/u, /XMLHttpRequest/u, /WebSocket/u, /sendBeacon/u, /\binnerHTML\b/u, /\beval\s*\(/u, /new Function\s*\(/u];
const violations = forbidden.filter((pattern) => pattern.test(source)).map(String);
if (violations.length) throw new Error(`Release security check failed: ${violations.join(', ')}`);

for (const required of ['src/cantonese/text-converter.js', 'src/cantonese/text-ui.js', 'src/cantonese/jyutping-ipa.js', 'src/cantonese/ukrainian-practical.js', 'src/styles/cantonese.css']) {
  await fs.access(path.join(root, required));
}

const dist = path.join(root, 'dist');
let totalBytes = 0;
const productionText = [];
await fs.access(dist);
for (const page of ['index.html', 'cantonese.html', 'cantonese-methodology.html']) {
  await fs.access(path.join(dist, page));
}
for (const legacyPage of ['mandarin.html', 'methodology.html']) {
  try {
    await fs.access(path.join(dist, legacyPage));
    throw new Error(`Release check failed: legacy Mandarin page ${legacyPage} must not be shipped in the Cantonese production site.`);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
async function sizeDir(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await sizeDir(full);
    else {
      totalBytes += (await fs.stat(full)).size;
      if (/\.(html|js|css)$/u.test(entry.name)) productionText.push({ path: path.relative(dist, full), content: await fs.readFile(full, 'utf8') });
    }
  }
}
await sizeDir(dist);
if (totalBytes === 0) throw new Error('Release check failed: dist/ exists but is empty.');
if (totalBytes > 2_000_000) throw new Error(`Static bundle exceeds 2 MB: ${totalBytes} bytes.`);
const legacyRuntime = /pinyin-pro|pypinyin|\bzhua\b|Кірносова|Кірносова—Цісар|НАНУ/u;
const legacyMatch = productionText.map(file => ({ path: file.path, match: file.content.match(legacyRuntime) })).find(file => file.match);
if (legacyMatch) throw new Error(`Release check failed: legacy Mandarin/Pinyin content ${legacyMatch.match[0]} found in ${legacyMatch.path}.`);

console.log(JSON.stringify({ security: 'pass', requiredFiles: 'pass', htmlEntries: ['index.html', 'cantonese.html', 'cantonese-methodology.html'], distBytes: totalBytes }, null, 2));
