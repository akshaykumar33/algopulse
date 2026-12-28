const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MAXC = 100000;
  const diff = new Int32Array(MAXC + 2);
  const prefK = new Int32Array(MAXC + 2);
  const prefK1 = new Int32Array(MAXC + 2);

  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const ls = new Int32Array(n);
    const rs = new Int32Array(n);
    let maxR = 0;
    for (let i = 0; i < n; i++) {
      const l = readInt();
      const r = readInt();
      ls[i] = l;
      rs[i] = r;
      if (r > maxR) maxR = r;
      diff[l]++;
      diff[r + 1]--;
    }

    let cur = 0;
    let totalK = 0;
    for (let i = 1; i <= maxR; i++) {
      cur += diff[i];
      diff[i] = 0;
      const isK = cur === k ? 1 : 0;
      const isK1 = cur === k + 1 ? 1 : 0;
      totalK += isK;
      prefK[i] = prefK[i - 1] + isK;
      prefK1[i] = prefK1[i - 1] + isK1;
    }
    diff[maxR + 1] = 0;

    let ans = 0;
    for (let i = 0; i < n; i++) {
      const l = ls[i];
      const r = rs[i];
      const val = totalK - (prefK[r] - prefK[l - 1]) + (prefK1[r] - prefK1[l - 1]);
      if (val > ans) ans = val;
    }
    print(ans);
  }
}

solve();
printAll();
