// One-line excuse for deleting prod: the prompt asked if I was sure, and I was.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `I deleted production, but in my defense the prompt only asked if I was sure, and I have never been more sure of anything.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
