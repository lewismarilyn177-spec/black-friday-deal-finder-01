// Bargain Beacon — entry program for black-friday-deal-finder-01 (Node 22, stdlib only).
//
// The deliverable is the static site in app/: plain files, no build step, nothing loads
// over the network — every deal, price and check time lives in app/data.js and the page
// renders from its own files. This program hands the entry in: it copies app/ and
// screenshots/ beside it into /output (MAKEFUN_OUTPUT_DIR outside the grader) and writes
// /output/dossier.json — the summary the judge reads — with the kit's vendored library.
// vendor/makefun-frontend.ts stays byte-identical to the kit's copy: the scorer rebuilds
// the dossier with the same library and compares the two byte for byte.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(root, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// the scorer's own caps: mirroring them here turns an oversize entry into a local failure
// instead of a rejected submission (4 screenshots at 256 KiB; 993 entries / 16 MiB in app/).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log('entry handed in at', out);
