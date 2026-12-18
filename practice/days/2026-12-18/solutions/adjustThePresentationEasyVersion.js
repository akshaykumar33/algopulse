const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++], m = +input[idx++];
    idx++;
    const a = [];
    for (let i = 0; i < n; i++) a.push(+input[idx++]);
    const seen = new Uint8Array(n + 1);
    let ptr = 0, ok = true;
    for (let i = 0; i < m; i++) {
      const x = +input[idx++];
      if (seen[x]) continue;
      if (ptr < n && a[ptr] === x) { seen[x] = 1; ptr++; } else ok = false;
    }
    out.push(ok ? 'YA' : 'TIDAK');
  }
}

solve();
console.log(out.join("\n"));
