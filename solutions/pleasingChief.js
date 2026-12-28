const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MAXN = 1005;
  const logFact = new Float64Array(MAXN);
  for (let i = 1; i < MAXN; i++) logFact[i] = logFact[i - 1] + Math.log(i);
  const logC = (n, r) => logFact[n] - logFact[r] - logFact[n - r];

  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const p = new Int32Array(n);
    const d = new Int32Array(k);
    for (let i = 0; i < n; i++) p[i] = readInt();
    for (let i = 0; i < k; i++) d[i] = readInt();
    p.sort();
    d.sort();

    const denomLog = logC(n, k);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const jMin = k - (n - i) > 0 ? k - (n - i) : 0;
      const jMax = i < k - 1 ? i : k - 1;
      let prob = Math.exp(logC(i, jMin) + logC(n - 1 - i, k - 1 - jMin) - denomLog);
      let s = 0;
      for (let j = jMin; j <= jMax; j++) {
        s += prob * d[j];
        if (j < jMax) {
          prob = prob * (i - j) * (k - 1 - j) / ((j + 1) * (n - i - k + j + 1));
        }
      }
      ans += s * p[i];
    }
    print((ans / 100).toFixed(3));
  }
}

solve();
printAll();
