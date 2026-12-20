const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    const best = new Int32Array(n + 1);
    best.fill(1000000000);
    let prev = 0;
    for (let i = 0; i < n; i++) {
      const c = Number(tokens[idx++]);
      const cur = prev + 1 < best[c] + 1 ? prev + 1 : best[c] + 1;
      if (prev < best[c]) best[c] = prev;
      prev = cur;
    }
    out.push(prev);
  }
}

solve();
console.log(out.join('\n'));
