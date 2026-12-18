const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number);
let idx = 0;

function solve() {
  const t = input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = input[idx++];
    const res = [];
    for (let k = 0; k < 3; k++) {
      const s = res.length;
      let v = 2 * n;
      while (((v - s) % 3 + 3) % 3 !== k) v--;
      for (; v >= 2; v -= 2) res.push(v);
    }
    out.push(res.length, res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
