import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// thinking_revised (final): hello, say it once and let the table groan.
// One batch, one crumb of a pun, one line delivered without a pause.
// No orders for garnish: the byte count is the whole recipe here.
// Leave every other slot empty; entry.txt is the entire meal.

const ownDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(ownDir, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const joke = 'I asked the bread why it was sad. It said it was feeling crummy.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, 'entry.txt'), joke, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(joke, 'utf8')} bytes`);
