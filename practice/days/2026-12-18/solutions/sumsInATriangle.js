const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++];
    let dp = [];
    for (let i = 0; i < n; i++) {
      const nd = new Array(i + 1);
      for (let j = 0; j <= i; j++) {
        const v = +input[idx++];
        const up = Math.max(j < i ? dp[j] : -Infinity, j > 0 ? dp[j - 1] : -Infinity);
        nd[j] = v + (i ? up : 0);
      }
      dp = nd;
    }
    out.push(Math.max(...dp));
  }
}

solve();
console.log(out.join('\n'));
