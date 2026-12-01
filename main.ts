// Star Catcher — entrypoint for the make.fun post-x bounty.
// The house reads the entry's X post from POST.json itself; all this
// program does is copy that file into the grader's output directory,
// the same bytes on every run, so the two graded runs agree.
// NOTE: the grader runs `node /bot/main.ts` with cwd `/` (never /bot),
// so POST.json must be resolved from this file's own location, never
// from a relative path. The copy is chmodded 0644 so the grader (a
// different user) can read it in /output.
import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "POST.json");
copyFileSync(join(here, "POST.json"), dest);
chmodSync(dest, 0o644);
