const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const readNum = () => Number(data[idx++]);

const LIMIT = 1e12;
const out = [];

function solve() {
  const T = readNum();
  for (let t = 0; t < T; t++) {
    const x = readNum();
    const y = readNum();
    const k = readNum();
    if (y === 1) {
      out.push('-1');
      continue;
    }
    const d = y - 1;
    let pos = k;
    let ok = true;
    for (let i = 0; i < x; i++) {
      const add = Math.floor((pos - 1) / d);
      if (add === 0) break;
      pos += add;
      if (pos > LIMIT) {
        ok = false;
        break;
      }
    }
    out.push(ok ? String(pos) : '-1');
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
