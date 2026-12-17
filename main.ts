// Fastest CSV Dedupe Sprint in Node — entry text is the main.mjs program
// itself (gate: /output/entry.txt, 1-1000 chars). No dependencies.
import { writeFileSync } from "node:fs";

const program = `// main.mjs: whole-line CSV dedupe in one pass. No field parsing, so
// quoted commas/escapes and CRLF survive byte-for-byte; rows compare
// exactly as lines, and a last row without a newline still counts.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
  if (lines.at(-1) === '') lines.pop(); // final-newline phantom
  if (lines.length > 1 && lines.at(-1) === '') lines.pop(); // + one trailing empty line
  const seen = new Set(), out = [];
  for (const row of lines) { // header first: seeded, so printed once
    const n = seen.size;
    seen.add(row);
    if (seen.size !== n) out.push(row); // one lookup; first occurrence wins
  }
  writeFileSync('/output/' + name.slice(0, -3) + '.out',
    out.length ? out.join('\\n') + '\\n' : '');
}
`;

if (program.length < 1 || program.length > 1000 || !program.trim()) {
  throw new Error(`entry text out of gate: ${program.length} chars`);
}
writeFileSync("/output/entry.txt", program);
console.log(`entry.txt written: ${program.length} chars`);
