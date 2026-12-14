const fs = require('fs');
const s = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = s.length;

function readInt() {
  while (ptr < len && s.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = s.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    const leftCnt = new Int32Array(n + 3);
    const rightCnt = new Int32Array(n + 3);
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      rightCnt[v]++;
    }
    let cur = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const v = a[i];
      cur -= leftCnt[v + 1];
      rightCnt[v]--;
      leftCnt[v]++;
      cur += rightCnt[v - 1];
      if (cur > ans) ans = cur;
    }
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
