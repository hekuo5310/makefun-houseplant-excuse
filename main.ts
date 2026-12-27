// Death By Dignity — entry for u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1.
// The plant files its death under dignity, not neglect.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The submitted sentence, kept exactly as written.
const line = "I didn't die of thirst; I died of dignity, after nine days of watching you post beach cocktails while I drank curtain-filtered sunlight and hope.";

// Re-check the kit gate at runtime so a bad edit fails here, not later.
const cap = 200;
if ([...line].length > cap || line.includes('\n')) {
  throw new Error(`line breaks the ${cap}-character one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
