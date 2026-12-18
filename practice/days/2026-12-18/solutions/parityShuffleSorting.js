const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++];
    const a = [];
    for (let i = 0; i < n; i++) a.push(+input[idx++]);
    if (n === 1) { out.push(0); continue; }
    out.push(n - 1, '1 ' + n);
    const v = (a[0] + a[n - 1]) % 2 === 1 ? a[0] : a[n - 1];
    for (let i = 1; i < n - 1; i++) out.push((a[i] + v) % 2 === 1 ? '1 ' + (i + 1) : (i + 1) + ' ' + n);
  }
}

solve();
console.log(out.join("\n"));
