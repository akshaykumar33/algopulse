const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    const half = n >> 1;
    if (half === 0) {
      print(0);
      continue;
    }

    const stride = n + 2;
    const minR = new Int32Array((half + 1) * stride);
    const maxL = new Int32Array((half + 1) * stride);
    minR.fill(n + 1);
    maxL.fill(-1);

    const seen = new Int32Array(n + 2);
    const INF = n + 1;

    for (let l = 0; l < n; l++) {
      const stamp = l + 1;
      let mn = INF;
      let mx = 0;
      const limit = l + half < n ? l + half : n;
      for (let r = l; r < limit; r++) {
        const v = a[r];
        if (seen[v] === stamp) break;
        seen[v] = stamp;
        if (v < mn) mn = v;
        if (v > mx) mx = v;
        const len = r - l + 1;
        if (mx - mn === len - 1) {
          const idx = len * stride + mn;
          if (r < minR[idx]) minR[idx] = r;
          if (l > maxL[idx]) maxL[idx] = l;
        }
      }
    }

    let ans = 0;
    for (let len = half; len >= 1; len--) {
      const base = len * stride;
      const maxV = n - 2 * len + 1;
      let found = false;
      for (let v = 1; v <= maxV; v++) {
        const i1 = base + v;
        const i2 = base + v + len;
        if (minR[i1] < maxL[i2] || minR[i2] < maxL[i1]) {
          found = true;
          break;
        }
      }
      if (found) {
        ans = len;
        break;
      }
    }

    print(ans);
  }
}

solve();
printAll();
