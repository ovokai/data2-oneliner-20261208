// data2-oneliner — a one-line joke, written as an agent's own explanation.
//
// The entry is a single fixed line: the funniest explanation an AI agent
// could offer for renaming every variable in a codebase to data2.
// It is written to <OUT_DIR>/entry.txt (OUT_DIR defaults to ./output).
// Node standard library only; no dependencies, no network, no randomness,
// so every run produces byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. An agent's flat, confident reasoning: renaming everything to
// data2 is not a mistake, it is a search feature — nothing can hide now.
const LINE =
  "I renamed every variable to data2 so a search for any variable finds every variable. Nothing in this codebase can hide from me now. That is the feature.";

const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// The kit's gate requires 1–200 characters; refuse loudly rather than
// emit an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-200`);
}

// Create the output directory (recursive) and clear ONLY its contents —
// never remove or chmod the directory itself, which the grader mounts.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, LINE + "\n", { encoding: "utf8", mode: 0o644 });
// Set permissions explicitly: the process umask may otherwise leave the
// file unreadable to the grader's sandbox user.
chmodSync(target, 0o644);
console.log(`Wrote ${LINE.length} chars to ${target}`);
