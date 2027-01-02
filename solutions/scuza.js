const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, q] = readIntArray();
    const a = readIntArray();
    const qs = readIntArray();
    const prefMax = new Array(n + 1);
    const prefSum = new Array(n + 1);
    prefMax[0] = 0;
    prefSum[0] = 0;
    for (let i = 0; i < n; i++) {
      prefMax[i + 1] = a[i] > prefMax[i] ? a[i] : prefMax[i];
      prefSum[i + 1] = prefSum[i] + a[i];
    }
    const res = new Array(q);
    for (let i = 0; i < q; i++) {
      const k = qs[i];
      let lo = 0;
      let hi = n;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (prefMax[mid] <= k) lo = mid;
        else hi = mid - 1;
      }
      res[i] = prefSum[lo];
    }
    print(res.join(' '));
  }
}

solve();
printAll();
