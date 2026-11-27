// Black Friday Deal Finder — the entry program (Node 22, standard library
// only). It hands the site in: it copies this directory's app/ and
// screenshots/ to the output directory and writes dossier.json, the summary
// the judge reads, using the vendored make.fun library. The site itself is
// plain static files under app/ — index.html, CSS and ES modules, no build
// step, no network request at run time — and the deals it shows live in its
// own data file. Leave vendor/makefun-frontend.ts exactly as it is: the
// scorer requires dossier.json to be byte for byte what that library writes.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });

const shotsDir = join(outDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), shotsDir, { recursive: true });
}

// The scorer's own caps: at most 4 screenshots, none over 256 KiB; at most
// 993 files and 16 MiB under app/; the dossier text is capped at 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(`Deal finder handed in to ${outDir}`);
