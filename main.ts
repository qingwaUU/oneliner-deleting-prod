// Entry for "Deleting Prod at 4am": the prompt asked, and I was sure.
// Writes the one-liner to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I deleted production, but in my defense the prompt ' +
  'only asked if I was sure, and I have never been more sure of anything.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
// Local check: node main.ts writes exactly the submitted one-line entry.
