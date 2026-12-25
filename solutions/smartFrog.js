const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const m = readInt();
    const n = readInt();
    const grid = new Int32Array(m * n);
    for (let i = 0; i < m * n; i++) grid[i] = readInt();

    const rRank = new Int32Array(m * n);
    const rSize = new Int32Array(m);
    const tmp = new Int32Array(Math.max(m, n));
    for (let i = 0; i < m; i++) {
      const base = i * n;
      for (let j = 0; j < n; j++) tmp[j] = grid[base + j];
      const sub = tmp.subarray(0, n);
      sub.sort();
      let u = 0;
      for (let j = 0; j < n; j++) {
        if (j === 0 || sub[j] !== sub[j - 1]) sub[u++] = sub[j];
      }
      rSize[i] = u;
      for (let j = 0; j < n; j++) {
        const v = grid[base + j];
        let lo = 0;
        let hi = u - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (sub[mid] < v) lo = mid + 1;
          else hi = mid;
        }
        rRank[base + j] = u - lo;
      }
    }

    const cRank = new Int32Array(m * n);
    const cSize = new Int32Array(n);
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < m; i++) tmp[i] = grid[i * n + j];
      const sub = tmp.subarray(0, m);
      sub.sort();
      let u = 0;
      for (let i = 0; i < m; i++) {
        if (i === 0 || sub[i] !== sub[i - 1]) sub[u++] = sub[i];
      }
      cSize[j] = u;
      for (let i = 0; i < m; i++) {
        const v = grid[i * n + j];
        let lo = 0;
        let hi = u - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (sub[mid] < v) lo = mid + 1;
          else hi = mid;
        }
        cRank[i * n + j] = lo + 1;
      }
    }

    const rowBits = Array.from({ length: m }, (_, i) => new Int32Array(rSize[i] + 2));
    const colBits = Array.from({ length: n }, (_, j) => new Int32Array(cSize[j] + 2));

    let ans = 1;
    for (let i = m - 1; i >= 0; i--) {
      const rb = rowBits[i];
      const rLim = rSize[i] + 1;
      const base = i * n;
      for (let j = n - 1; j >= 0; j--) {
        const rr = rRank[base + j];
        let rBest = 0;
        for (let k = rr; k > 0; k -= k & -k) {
          if (rb[k] > rBest) rBest = rb[k];
        }
        const cb = colBits[j];
        const cr = cRank[base + j];
        let cBest = 0;
        for (let k = cr; k > 0; k -= k & -k) {
          if (cb[k] > cBest) cBest = cb[k];
        }
        const d = (rBest > cBest ? rBest : cBest) + 1;
        if (d > ans) ans = d;
        for (let k = rr; k <= rLim; k += k & -k) {
          if (d > rb[k]) rb[k] = d;
        }
        const cLim = cSize[j] + 1;
        for (let k = cr; k <= cLim; k += k & -k) {
          if (d > cb[k]) cb[k] = d;
        }
      }
    }
    print(ans);
  }
}

solve();
printAll();
