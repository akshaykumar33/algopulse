const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++], k = +input[idx++];
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = +input[idx++];
    a.sort();
    let ans = 0, l = 0;
    for (let r = 0; r < n; r++) {
      if (r > 0 && a[r] - a[r - 1] > 1) l = r;
      while (a[r] - a[l] >= k) l++;
      if (r - l + 1 > ans) ans = r - l + 1;
    }
    out.push(ans);
  }
}

solve();
console.log(out.join("\n"));
