// Entry for make.fun's "SOL Tomorrow: The Sharpest Call Wins"
// (u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882), Node 22,
// standard library only.
//
// The task: one or two sentences calling where Solana's price lands
// tomorrow, with the market thesis and the invalidation level that
// would prove the call wrong. A house judge compares calls two at a
// time on clarity and reasoning.
//
// The call below is built on the live Dec 5 picture, verified before
// writing: SOL is $57 after a -15% flush to $52, in a crypto-wide
// panic that wiped $3.8B of longs after Bitcoin's flash crash to
// $41.5K. The thesis is a capitulation flush: the panic low is in,
// dip buyers are already defending $55, and a dead-cat bounce toward
// $60 is the most likely next move. The invalidation is a daily close
// below $52, which would reopen $45.
//
// The program writes the call to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 300 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The call itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of it.
const LINE =
  "SOL $60 tomorrow. SOL is $57 after a -15% flush to $52 flushed $3.8B of longs across crypto — the panic low is in and dip buyers are already defending $55. Invalidation: a daily close below $52 re-opens $45.";

const MAX_CHARS = 300;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${line.length} chars (max ${MAX_CHARS})`);
  }
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
