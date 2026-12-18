const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const s = input[idx++], n = s.length, h = n >> 1;
    const cnt = new Array(26).fill(0);
    for (let i = 0; i < h; i++) { cnt[s.charCodeAt(i) - 97]++; cnt[s.charCodeAt(n - 1 - i) - 97]--; }
    out.push(cnt.every(x => x === 0) ? 'YES' : 'NO');
  }
}

solve();
console.log(out.join('\n'));
