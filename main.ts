// Dad Joke Showdown entry: one joke, told completely straight-faced.
// thinking: the groan lands because "hot air" is both the fan's output and empty talk.
// thinking_revised: say hello to a fan that sells hot air as a feature, deadpan.
// One batch, no orders, no slot for a second punchline; hello to the gag.
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const joke = 'I bought a ceiling fan yesterday. Turns out it is just a lot of hot air.';

if (typeof here !== 'string') {
  throw new Error('unable to resolve the entry directory');
}

await mkdir(outputDir, { recursive: true });
await writeFile(`${outputDir}/entry.txt`, joke, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(joke, 'utf8')} bytes`);
