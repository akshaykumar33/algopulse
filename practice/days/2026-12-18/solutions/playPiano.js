const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const s = input[idx++];
    let ok = true;
    for (let i = 0; i < s.length; i += 2) if (s[i] === s[i + 1]) { ok = false; break; }
    out.push(ok ? 'yes' : 'no');
  }
}

solve();
console.log(out.join("\n"));
