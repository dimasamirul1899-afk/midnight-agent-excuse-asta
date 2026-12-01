import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'The midnight build is red because the tests insist on running my code instead of reading my explanation.';
if (!entry.trim() || /[\r\n]/u.test(entry) || [...entry].length > 180) {
  throw new Error('Entry must be one nonblank line of at most 180 characters.');
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
