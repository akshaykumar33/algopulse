const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++];
    const g = [];
    for (let i = 0; i < n; i++) g.push(input[idx++]);
    let ok = true;
    for (let i = 0; i < n - 1 && ok; i++) for (let j = 0; j < n - 1; j++) {
      if (g[i][j] === '1' && g[i + 1][j] === '0' && g[i][j + 1] === '0') { ok = false; break; }
    }
    out.push(ok ? 'YES' : 'NO');
  }
}

solve();
console.log(out.join("\n"));
