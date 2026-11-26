// NusaStats — main.ts (Node 22, hanya pustaka standar)
//
// Program penyerah entri: menyalin app/ dan screenshots/ dari samping berkas
// ini ke /output, lalu menulis /output/dossier.json memakai buildDossier dari
// vendor/makefun-frontend.ts (salinan kit, tidak diubah). Di luar grader,
// MAKEFUN_OUTPUT_DIR menggantikan /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Screenshot disimpan di repo sebagai base64 satu baris (*.b64) karena
// push-files hanya menerima teks UTF-8; program ini mendekodekannya kembali
// menjadi PNG/JPEG asli di /output sebelum buildDossier membacanya.
//
// Program berjalan dua kali dan kedua jalan harus menulis byte yang sama.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  for (const name of readdirSync(join(here, 'screenshots'))) {
    const src = join(here, 'screenshots', name);
    if (name.endsWith('.b64')) {
      const raw = readFileSync(src, 'utf8').trim();
      writeFileSync(join(out, 'screenshots', name.slice(0, -4)), Buffer.from(raw, 'base64'));
    } else {
      cpSync(src, join(out, 'screenshots', name));
    }
  }
}

// Batas yang sama dengan gate: paling banyak 4 screenshot @ 256 KiB,
// app/ paling banyak 993 entri dan 16 MiB, teks dossier paling banyak 160 KiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
