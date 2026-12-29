const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const w = new Int32Array(n);
    for (let i = 0; i < n; i++) w[i] = readInt();

    const bit = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      bit[i] += 1;
      const p = i + (i & -i);
      if (p <= n) bit[p] += bit[i];
    }

    let maxPow = 1;
    while ((maxPow << 1) <= n) maxPow <<= 1;

    const res = new Int32Array(n);
    for (let i = n - 1; i >= 0; i--) {
      let k = i + 1 - w[i];
      let pos = 0;
      for (let step = maxPow; step > 0; step >>= 1) {
        const next = pos + step;
        if (next <= n && bit[next] < k) {
          k -= bit[next];
          pos = next;
        }
      }
      const rank = pos + 1;
      res[i] = rank;
      for (let j = rank; j <= n; j += j & -j) bit[j]--;
    }

    print(res.join(' '));
  }
}

solve();
printAll();
