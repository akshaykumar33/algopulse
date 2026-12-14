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
  let rem = readInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();
  a.sort();
  let nonFailed = 0;
  for (let i = 0; i < n; i++) {
    const need = (a[i] + 1) >> 1;
    if (rem >= need) {
      rem -= need;
      nonFailed++;
    } else {
      break;
    }
  }
  let succ = 0;
  for (let i = 0; i < nonFailed; i++) {
    const extra = a[i] >> 1;
    if (rem >= extra) {
      rem -= extra;
      succ++;
    } else {
      break;
    }
  }
  console.log((n - nonFailed) + ' ' + succ);
}

solve();
