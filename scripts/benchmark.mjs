import { performance } from 'node:perf_hooks';
import { transcribeCantoneseText } from '../src/cantonese/text-converter.js';

// Throughput smoke benchmark only: it does not measure transcription accuracy.
const sample = '香港人講廣東話。';
const sizes = [1, 10, 100, 1000];
const results = [];
for (const size of sizes) {
  const source = Array.from({ length: Math.ceil(size / Array.from(sample).length) }, () => sample)
    .join('')
    .slice(0, size);
  const start = performance.now();
  const output = transcribeCantoneseText(source);
  const milliseconds = Number((performance.now() - start).toFixed(3));
  results.push({
    codePoints: Array.from(source).length,
    milliseconds,
    tokens: output.tokens.length,
    issues: output.issues.length,
    engine: output.engine,
    pipeline: output.pipeline,
  });
}
console.table(results);
