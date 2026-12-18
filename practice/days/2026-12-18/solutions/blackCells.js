const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++];
    const a = [];
    for (let i = 0; i < n; i++) a.push(BigInt(input[idx++]));
    const pairMax = (b) => { let m = 1n; for (let i = 0; i + 1 < b.length; i += 2) if (b[i + 1] - b[i] > m) m = b[i + 1] - b[i]; return m; };
    if (n % 2 === 0) { out.push(pairMax(a).toString()); continue; }
    let best = -1n;
    for (let i = 0; i < n; i++) {
      const m = pairMax(a.slice(0, i).concat(a.slice(i + 1)));
      if (best < 0n || m < best) best = m;
    }
    out.push(best.toString());
  }
}

solve();
console.log(out.join("\n"));
