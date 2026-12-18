const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++];
    const freq = new Map();
    for (let i = 0; i < n; i++) { const v = +input[idx++]; freq.set(v, (freq.get(v) || 0) + 1); }
    let bv = Infinity, bc = 0;
    for (const [v, c] of freq) if (c > bc || (c === bc && v < bv)) { bv = v; bc = c; }
    out.push(bv + ' ' + bc);
  }
}

solve();
console.log(out.join('\n'));
