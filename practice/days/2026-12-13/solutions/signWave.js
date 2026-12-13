const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const s = readInt();
    const c = readInt();
    const k = readInt();
    let ans = s >= k ? 2n : 0n;
    const maxQ = Math.max(s, c + 1);
    for (let q = 1; q <= maxQ; q++) {
      let cnt = s >= q ? s - q + 1 : 0;
      if (q >= 2 && q <= c + 1) cnt++;
      if (cnt >= k) {
        ans += 1n << BigInt(q - 1);
      }
    }
    output.push(ans.toString());
  }
}

solve();
console.log(output.join('\n'));
