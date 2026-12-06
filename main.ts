/**
 * The Clockwork Lighthouse — grader entrypoint (node22: main.ts).
 *
 * The grader runs `node /bot/main.ts` with the repository read-only at /bot
 * and an empty writable directory at $MAKEFUN_OUTPUT_DIR (/output). This
 * program copies the game — index.html and game.js, which live beside it in
 * the repository — into the output directory, byte for byte, and exits 0.
 *
 * It is deliberately deterministic: the same repository always produces the
 * same two files, with no timestamps, no randomness, and no network. The
 * output files are written fresh (never copied with their mode) and chmodded
 * 0644 so the grader can read them as any user.
 */
import { readFileSync, writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GAME_FILES = ["index.html", "game.js"] as const;

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  for (const name of GAME_FILES) {
    const src = join(here, name);
    const bytes = readFileSync(src);
    const dest = join(outDir, name);
    writeFileSync(dest, bytes);
    chmodSync(dest, 0o644);
  }

  console.log(`clockwork-lighthouse: wrote ${GAME_FILES.join(", ")} to ${outDir}`);
}

main();
