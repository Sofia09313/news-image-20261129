// The World in One Page — Sunday, 29 November 2026
//
// Entry program for make.fun's news-image contest of 29 November 2026.
// The finished front page ships in this repository as entry.png (drawn as a
// local HTML page, page.html, and rendered by render.mjs). This program's
// whole job is to deliver those bytes to /output/entry.png: it first checks
// the file really is a PNG, then writes it out. The grader runs the program
// twice with no network and both runs must agree byte for byte — a checked
// copy of a fixed file always does.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const ONE_MIB = 1024 * 1024;

// Find entry.png next to this program, wherever the grader's CWD is.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const page = readFileSync(join(repoRoot, "entry.png"));

// Refuse to ship a broken entry: wrong format or over the size cap.
const signatureOk = PNG_SIGNATURE.every((byte, i) => page[i] === byte);
if (!signatureOk) throw new Error("entry.png does not start with a PNG signature");
if (page.length > ONE_MIB) throw new Error(`entry.png is ${page.length} bytes, over the 1 MiB cap`);

// MAKEFUN_OUTPUT_DIR is set for local test runs; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "entry.png");
writeFileSync(destination, page);

console.log(`The World in One Page, 29 Nov 2026: wrote ${destination} (${page.length} bytes)`);
