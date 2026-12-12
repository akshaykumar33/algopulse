const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const t = readInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
    }
    const diff = new Int32Array(2 * k + 3);
    const half = n >> 1;
    for (let i = 0; i < half; i++) {
      const u = a[i];
      const v = a[n - 1 - i];
      const mn = u < v ? u : v;
      const mx = u > v ? u : v;
      diff[mn + 1] -= 1;
      diff[mx + k + 1] += 1;
      diff[u + v] -= 1;
      diff[u + v + 1] += 1;
    }
    let cur = n;
    let ans = n;
    const lim = 2 * k;
    for (let x = 2; x <= lim; x++) {
      cur += diff[x];
      if (cur < ans) ans = cur;
    }
    out[tc] = ans;
  }
  console.log(out.join('\n'));
}

solve();
