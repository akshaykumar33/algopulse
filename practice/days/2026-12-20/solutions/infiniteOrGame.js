const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    const k = Number(tokens[idx++]);
    const seen = new Uint8Array(k);
    for (let i = 0; i < n; i++) {
      const v = Number(tokens[idx++]);
      if (v > 0 && (v & (v - 1)) === 0) {
        const b = 31 - Math.clz32(v);
        if (b < k) seen[b] = 1;
      }
    }
    let ans = 0;
    for (let b = 0; b < k; b++) {
      if (seen[b] === 0) ans++;
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
