const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let idx = 0;

const readLine = () => input[idx++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function digLen(x) {
  let c = 0;
  while (x > 0) {
    x = Math.floor(x / 10);
    c++;
  }
  return c;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    const b = readIntArray();
    const map = new Map();
    for (let i = 0; i < n; i++) {
      const v = a[i];
      map.set(v, (map.get(v) || 0) + 1);
    }
    const remB = [];
    for (let i = 0; i < n; i++) {
      const v = b[i];
      const c = map.get(v) || 0;
      if (c > 0) {
        if (c === 1) map.delete(v);
        else map.set(v, c - 1);
      } else {
        remB.push(v);
      }
    }
    const cntA = new Int32Array(10);
    const cntB = new Int32Array(10);
    let ans = 0;
    for (const [v, c] of map.entries()) {
      if (v >= 10) {
        cntA[digLen(v)] += c;
        ans += c;
      } else {
        cntA[v] += c;
      }
    }
    for (let i = 0; i < remB.length; i++) {
      const v = remB[i];
      if (v >= 10) {
        cntB[digLen(v)]++;
        ans++;
      } else {
        cntB[v]++;
      }
    }
    for (let d = 2; d <= 9; d++) {
      ans += Math.abs(cntA[d] - cntB[d]);
    }
    print(ans);
  }
}

solve();
printAll();
