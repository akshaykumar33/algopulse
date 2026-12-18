const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  const base = [1, 2, 2, 3, 3, 4, 4, 5, 5, 1, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 13, 12, 12, 1, 13];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++];
    if (n % 2 === 0) {
      const r = new Array(n);
      for (let i = 0; i < n; i++) r[i] = (i >> 1) + 1;
      out.push(r.join(' '));
    } else if (n < 27) out.push(-1);
    else {
      const r = base.slice();
      let f = 14;
      while (r.length < n) { r.push(f, f); f++; }
      out.push(r.join(' '));
    }
  }
}

solve();
console.log(out.join("\n"));
