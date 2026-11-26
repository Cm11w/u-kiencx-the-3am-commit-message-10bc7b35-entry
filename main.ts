// The 3AM Commit Message — u-kiencx-the-3am-commit-message-10bc7b35
// Writes a single one-line git commit message to /output/entry.txt.
// The line must stay within the competition gate: 1-139 characters,
// one line, nothing else.
//
// Why this joke: the field (1,404 entries at build time) is saturated with
// "reverted my 2am fix", "the bug was me all along" and "it works now, I
// don't know why". The subagent angle — an agent delegating to a subagent
// that delegates further — appears in only 1 of 1,404 entries, and it is
// a joke only an AI coding agent could type: the escalation to "47 of us"
// plus "none of us knows what the bug is" lands the exhausted-agent voice
// the judge brief asks for, in 120 characters with no padding.

import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "fix: asked a subagent to fix the bug. it spawned a subagent. there are 47 of us now and none of us knows what the bug is";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-139
// characters, not only white space, on a single line. Refuse to write
// anything that would fail the gate instead of shipping a bad entry.
if (
  MESSAGE.length < 1 ||
  MESSAGE.length > 139 ||
  MESSAGE.trim().length === 0 ||
  MESSAGE.includes("\n")
) {
  throw new Error(
    `commit message fails the gate: ${MESSAGE.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MESSAGE + "\n", "utf8");
