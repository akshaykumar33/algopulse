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
    const x = new Int32Array(n);
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) x[i] = readInt();
    for (let i = 0; i < n; i++) p[i] = readInt();
    let r1 = 0;
    while (r1 + 1 < n && x[r1] + p[r1] >= x[r1 + 1]) r1++;
    let pLeft = 0;
    while (pLeft + 1 < n && x[pLeft + 1] - p[pLeft + 1] <= x[pLeft]) pLeft++;
    let sRight = n - 1;
    while (sRight - 1 >= 0 && x[sRight - 1] + p[sRight - 1] >= x[sRight]) sRight--;
    let lN = n - 1;
    while (lN - 1 >= 0 && x[lN] - p[lN] <= x[lN - 1]) lN--;
    const leftBound = r1 > pLeft ? r1 : pLeft;
    const rightBound = sRight < lN ? sRight : lN;
    output.push(leftBound + 1 >= rightBound ? 'YES' : 'NO');
  }
}

solve();
console.log(output.join('\n'));
