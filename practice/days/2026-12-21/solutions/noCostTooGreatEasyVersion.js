'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const MAXV = 200005;
const spf = new Int32Array(MAXV + 1);
for (let i = 2; i <= MAXV; i++) {
  if (spf[i] === 0) {
    spf[i] = i;
    if (i * i <= MAXV) {
      for (let j = i * i; j <= MAXV; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
}

const seen = new Int32Array(MAXV + 1);
const out = [];
const T = readInt();
for (let tc = 1; tc <= T; tc++) {
  const n = readInt();
  const a = new Int32Array(n);
  let ans = 2;
  for (let i = 0; i < n; i++) {
    let x = readInt();
    a[i] = x;
    if (ans === 0) continue;
    while (x > 1) {
      const p = spf[x];
      while (x % p === 0) x = (x / p) | 0;
      if (seen[p] === tc) {
        ans = 0;
        break;
      }
      seen[p] = tc;
    }
  }
  for (let i = 0; i < n; i++) readInt();
  if (ans > 0) {
    for (let i = 0; i < n; i++) {
      let x = a[i] + 1;
      while (x > 1) {
        const p = spf[x];
        while (x % p === 0) x = (x / p) | 0;
        if (seen[p] === tc) {
          ans = 1;
          break;
        }
      }
      if (ans === 1) break;
    }
  }
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
