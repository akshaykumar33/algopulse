'use strict';

const fs = require('fs');

const MAXA = 10000000;
const spf = new Uint16Array(MAXA + 1);
for (let i = 2; i <= 3162; i++) {
  if (spf[i] === 0) {
    for (let j = i * i; j <= MAXA; j += i) {
      if (spf[j] === 0) spf[j] = i;
    }
  }
}

function getSqf(x) {
  let res = 1;
  while (spf[x] !== 0) {
    const p = spf[x];
    let odd = 0;
    while (x % p === 0) {
      x = Math.floor(x / p);
      odd ^= 1;
    }
    if (odd) res *= p;
  }
  if (x > 1) res *= x;
  return res;
}

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const lastSeen = new Int32Array(MAXA + 1);
  let segId = 1;
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    nextInt();
    let ans = 1;
    segId++;
    for (let i = 0; i < n; i++) {
      const val = getSqf(nextInt());
      if (lastSeen[val] === segId) {
        ans++;
        segId++;
      }
      lastSeen[val] = segId;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
