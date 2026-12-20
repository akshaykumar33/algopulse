const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const d = Number(data[ptr++]);
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = Number(data[ptr++]);
    let win = 0;
    for (let k = 1; k <= d; k++) {
      win += a[k] + a[n - k];
    }
    const twoD = 2 * d;
    let ans = 0n;
    for (let i = 0; i < n; i++) {
      const c = twoD * a[i] - win;
      if (c > 0) ans += BigInt(c);
      const addIdx = (i + d + 1) % n;
      const subIdx = (i - d + n) % n;
      win += a[i] - a[(i + 1) % n] + a[addIdx] - a[subIdx];
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
