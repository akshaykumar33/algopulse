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

const MOD = 1000000007;

function solve() {
  const t = nextInt();
  const qs = new Int32Array(t);
  let maxN = 1;
  for (let i = 0; i < t; i++) {
    const n = nextInt();
    qs[i] = n;
    if (n > maxN) maxN = n;
  }
  const isComp = new Uint8Array(maxN + 1);
  const lim = Math.floor(Math.sqrt(maxN));
  for (let i = 2; i <= lim; i++) {
    if (isComp[i] === 0) {
      for (let j = i * i; j <= maxN; j += i) {
        isComp[j] = 1;
      }
    }
  }
  const ans = new Int32Array(maxN + 1);
  ans[0] = 1;
  ans[1] = 1;
  let pi = 0;
  let cur = 1;
  for (let i = 2; i <= maxN; i++) {
    if (isComp[i] === 0) pi++;
    cur = (cur * (1 + pi)) % MOD;
    ans[i] = cur;
  }
  const out = new Array(t);
  for (let i = 0; i < t; i++) {
    out[i] = ans[qs[i]];
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
