'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

function solve() {
  const t = nextInt();
  const qs = new Int32Array(t);
  let maxN = 1;
  for (let i = 0; i < t; i++) {
    const n = nextInt();
    qs[i] = n;
    if (n > maxN) maxN = n;
  }
  const spf = new Int32Array(maxN + 1);
  const lim = Math.floor(Math.sqrt(maxN));
  for (let i = 2; i <= maxN; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i <= lim) {
        for (let j = i * i; j <= maxN; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const out = new Array(t);
  for (let i = 0; i < t; i++) {
    let n = qs[i];
    let res = 1;
    while (n > 1) {
      const p = spf[n];
      let pk = 1;
      let term = 1;
      while (n % p === 0) {
        n = (n / p) | 0;
        const prev = pk;
        pk *= p;
        term += pk * (pk - prev);
      }
      res *= term;
    }
    out[i] = res;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
