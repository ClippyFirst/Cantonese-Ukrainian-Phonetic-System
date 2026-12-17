import fs from 'node:fs/promises';
import { generateMappings } from '../src/data/transcription.js';
import { traditionalToSimplified } from '../src/app/pinyin-pro-adapter.js';
const source = await fs.readFile(new URL('../zh-in-ua.csv', import.meta.url), 'utf8');
const mappings = generateMappings(source);
const output = `// Generated from zh-in-ua.csv. Do not edit manually.\nexport const transcriptionMap = ${JSON.stringify(mappings, null, 2)};\n`;
const target = new URL('../src/generated/transcription-map.js', import.meta.url);
await fs.mkdir(new URL('../src/generated/', import.meta.url), { recursive: true });
await fs.writeFile(target, output, 'utf8');
const packageData = new URL('../python/src/zhua/data/zh-in-ua.csv', import.meta.url);
await fs.mkdir(new URL('../python/src/zhua/data/', import.meta.url), { recursive: true });
await fs.copyFile(new URL('../zh-in-ua.csv', import.meta.url), packageData);
const scriptMap = new URL('../python/src/zhua/data/traditional-to-simplified.json', import.meta.url);
await fs.writeFile(scriptMap, JSON.stringify(traditionalToSimplified) + '\n', 'utf8');
console.log(`Generated ${output.length} bytes of JS maps, synchronized Python CSV data and ${Object.keys(traditionalToSimplified).length} script variants.`);

const cantoneseData = new URL('../data/cantonese/', import.meta.url);
const pythonCantoneseData = new URL('../python/src/cantonese_ukrainian/data/', import.meta.url);
await fs.mkdir(pythonCantoneseData, { recursive: true });
for (const name of ['lshk-attested-jyutping-syllables.json', 'lshk-rime-ipa-reference.json', 'ukrainian-rime-proposal.json', 'ukrainian-onset-proposal.json']) {
  await fs.copyFile(new URL(name, cantoneseData), new URL(name, pythonCantoneseData));
}
