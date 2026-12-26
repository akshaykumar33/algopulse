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
    const a = new Int32Array(n + 1);
    const cnt = new Int32Array(n + 2);
    const sumIdx = new Float64Array(n + 2);

    for (let i = 1; i <= n; i++) {
      const v = readInt();
      a[i] = v;
      cnt[v]++;
      sumIdx[v] += i;
    }

    for (let h = n - 1; h >= 1; h--) {
      cnt[h] += cnt[h + 1];
      sumIdx[h] += sumIdx[h + 1];
    }

    let total = 0;
    for (let h = 1; h <= n; h++) {
      const c = cnt[h];
      if (c > 0) {
        total += c * n - (c * (c - 1)) / 2 - sumIdx[h];
      }
    }

    let bestDelta = 0;
    for (let i = 1; i <= n; i++) {
      const h = a[i];
      const delta = i + cnt[h] - 1 - n;
      if (delta > bestDelta) bestDelta = delta;
    }

    print(total + bestDelta);
  }
}

solve();
printAll();
