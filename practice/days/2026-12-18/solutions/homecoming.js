const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const a = +input[idx++], b = +input[idx++], p = +input[idx++];
    const s = input[idx++], n = s.length;
    let cost = 0, last = '', ans = 1;
    for (let i = n - 2; i >= 0; i--) {
      if (s[i] !== last) { cost += s[i] === 'A' ? a : b; last = s[i]; }
      if (cost > p) { ans = i + 2; break; }
    }
    out.push(ans);
  }
}

solve();
console.log(out.join("\n"));
