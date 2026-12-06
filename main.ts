import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const MIN_CHARS = 1;
const MAX_CHARS = 280;

const LINE =
  'A used guitar, a decent amp, and a year of Tuesday-night open mics: the money buys a room full of people who would clap for a song I only half know.';

function validate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`length outside ${MIN_CHARS}-${MAX_CHARS}: ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error('only white space');
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('more than one line');
  }
}

const line = LINE.trim();
validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = `${outDir}/entry.txt`;
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, `${line}\n`, 'utf8');

const back = readFileSync(file, 'utf8').replace(/\n$/, '');
validate(back);
if (back !== line) {
  throw new Error('read-back mismatch');
}
console.log(`wrote ${back.length} chars to ${file}`);