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

function solve() {
  const n = readInt();
  const k = readInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();
  a.sort();
  let ans = a[n - 1] - a[0];
  const lowInc = a[0] + k;
  const highDec = a[n - 1] - k;
  for (let i = 0; i < n - 1; i++) {
    if (a[i + 1] < k) continue;
    const minH = lowInc < a[i + 1] - k ? lowInc : a[i + 1] - k;
    const maxH = highDec > a[i] + k ? highDec : a[i] + k;
    const diff = maxH - minH;
    if (diff < ans) ans = diff;
  }
  console.log(ans);
}

solve();
