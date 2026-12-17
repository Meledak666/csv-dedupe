import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs: latin1 = byte-exact, no UTF-8 decode.
// One indexOf scan, one Set probe/row, one join/write.
import {readdirSync, readFileSync, writeFileSync} from 'node:fs';
const ids = readdirSync('/input').filter(f=>f.endsWith('.in')).map(f=>f.slice(0,-3));
for (const id of ids) {
  const csv = readFileSync('/input/' + id + '.in', 'latin1');
  let end = csv.indexOf('\\n');
  if (end < 0) end = csv.length;
  const out = csv ? [csv.slice(0, end)] : []; // header outside seen
  const seen = new Set();
  for (let pos = end + 1; pos < csv.length; pos = end + 1) {
    end = csv.indexOf('\\n', pos);
    if (end < 0) end = csv.length;
    const row = csv.slice(pos, end);
    const n = seen.size; // size trick: one probe, not has+add
    if (seen.add(row).size > n) out.push(row);
  } // final newline invents no trailing empty row
  writeFileSync('/output/' + id + '.out', out.length ? out.join('\\n') + '\\n' : '', 'latin1');
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
