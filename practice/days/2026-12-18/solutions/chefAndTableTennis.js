const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const s = input[idx++];
    let a = 0, b = 0, res = '';
    for (const c of s) {
      if (c === '1') a++; else b++;
      if ((a >= 11 || b >= 11) && Math.abs(a - b) >= 2) { res = a > b ? 'WIN' : 'LOSE'; break; }
    }
    out.push(res || (a > b ? 'WIN' : 'LOSE'));
  }
}

solve();
console.log(out.join('\n'));
