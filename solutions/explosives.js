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
    const m = readInt();
    const suf = new Int32Array(n + 2);
    for (let i = 0; i < n; i++) {
      suf[readInt()]++;
    }
    for (let i = n; i >= 1; i--) {
      suf[i] += suf[i + 1];
    }
    const b = new Int32Array(m);
    for (let i = 0; i < m; i++) {
      b[i] = readInt();
    }
    b.sort();
    let sum = 0;
    let minNeed = n;
    let ans = -1;
    for (let k = 1; k <= m; k++) {
      const p = b[m - k];
      sum += p;
      const need = p + suf[p + 1];
      if (need < minNeed) minNeed = need;
      if (sum >= minNeed) {
        ans = k;
        break;
      }
    }
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
