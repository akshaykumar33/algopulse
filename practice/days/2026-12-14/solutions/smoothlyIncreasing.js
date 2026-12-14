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

const buf = new Int32Array(32);

function isSmooth(m) {
  while (m > 1) {
    for (let j = 0; j < m - 1; j++) {
      const d = buf[j + 1] - buf[j];
      if (d <= 0) return false;
      buf[j] = d;
    }
    m--;
  }
  return true;
}

const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    if (n > 31) {
      for (let i = 0; i < n; i++) readInt();
      output.push('0'.repeat(n));
      continue;
    }
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let bad = 0;
    for (let i = 0; i < n - 1; i++) {
      if (a[i] >= a[i + 1]) bad++;
    }
    if (bad > 2) {
      output.push('0'.repeat(n));
      continue;
    }
    let res = '';
    for (let skip = 0; skip < n; skip++) {
      let idx = 0;
      for (let i = 0; i < n; i++) {
        if (i !== skip) buf[idx++] = a[i];
      }
      res += isSmooth(idx) ? '1' : '0';
    }
    output.push(res);
  }
}

solve();
console.log(output.join('\n'));
