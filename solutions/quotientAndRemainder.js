const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);
const readBigInt = () => BigInt(data[idx++]);

const out = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k1 = readBigInt() + 1n;
    const q = new Int32Array(n);
    for (let i = 0; i < n; i++) q[i] = readInt();
    const r = new Int32Array(n);
    for (let i = 0; i < n; i++) r[i] = readInt();
    q.sort();
    r.sort();
    let j = 0;
    let ans = 0;
    for (let i = n - 1; i >= 0 && j < n; i--) {
      if (BigInt(q[i] + 1) * BigInt(r[j] + 1) <= k1) {
        ans++;
        j++;
      }
    }
    out.push(ans);
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
