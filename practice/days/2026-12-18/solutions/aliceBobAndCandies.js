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
    let l = 0, r = n - 1, prev = 0, moves = 0, sa = 0, sb = 0, turn = 0;
    while (l <= r) {
      let cur = 0;
      if (turn === 0) while (l <= r && cur <= prev) cur += a[l++];
      else while (l <= r && cur <= prev) cur += a[r--];
      if (turn === 0) sa += cur; else sb += cur;
      prev = cur; moves++; turn ^= 1;
    }
    out.push(moves + ' ' + sa + ' ' + sb);
  }
}

solve();
console.log(out.join("\n"));
