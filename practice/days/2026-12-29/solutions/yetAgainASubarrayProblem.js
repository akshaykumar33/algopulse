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
  const MAXA = 2000;
  const bit = new Int32Array(MAXA + 1);
  const freq = new Int32Array(MAXA + 1);

  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const k = readInt();
    const arr = new Int32Array(n);
    let maxVal = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      arr[i] = v;
      if (v > maxVal) maxVal = v;
    }

    const posArr = new Int32Array(n + 1);
    for (let len = 1; len <= n; len++) {
      const m = Math.ceil(k / len);
      posArr[len] = Math.ceil(k / m);
    }

    let topBit = 1;
    while ((topBit << 1) <= maxVal) topBit <<= 1;

    let ans = 0;
    for (let l = 0; l < n; l++) {
      bit.fill(0, 0, maxVal + 1);
      freq.fill(0, 0, maxVal + 1);
      for (let r = l; r < n; r++) {
        const v = arr[r];
        freq[v]++;
        for (let idx = v; idx <= maxVal; idx += idx & -idx) {
          bit[idx]++;
        }
        let target = posArr[r - l + 1];
        let x = 0;
        for (let step = topBit; step > 0; step >>= 1) {
          const next = x + step;
          if (next <= maxVal && bit[next] < target) {
            target -= bit[next];
            x = next;
          }
        }
        x++;
        const f = freq[x];
        if (f <= maxVal && freq[f] > 0) ans++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
