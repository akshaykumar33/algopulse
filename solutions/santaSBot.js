'use strict';

const fs = require('fs');

const MOD = 998244353;

function mulMod(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  return (((ah * b) % MOD) * 32768 + al * b) % MOD;
}

function modPow(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mulMod(res, b);
    b = mulMod(b, b);
    e = Math.floor(e / 2);
  }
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
  if (len === 0) return;
  const n = nextInt();
  if (n === 0) return;
  const startPos = pos;
  const cnt = new Int32Array(1000001);
  let maxK = 1;
  for (let i = 0; i < n; i++) {
    const k = nextInt();
    if (k > maxK) maxK = k;
    for (let j = 0; j < k; j++) {
      cnt[nextInt()]++;
    }
  }
  const inv = new Int32Array(maxK + 1);
  inv[1] = 1;
  for (let i = 2; i <= maxK; i++) {
    const q = Math.floor(MOD / i);
    const r = MOD - q * i;
    inv[i] = (MOD - mulMod(q, inv[r])) % MOD;
  }
  pos = startPos;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const k = nextInt();
    let cur = 0;
    for (let j = 0; j < k; j++) {
      cur += cnt[nextInt()];
    }
    sum = (sum + mulMod(cur % MOD, inv[k])) % MOD;
  }
  const invN = modPow(n, MOD - 2);
  const invN2 = mulMod(invN, invN);
  console.log(mulMod(sum, invN2));
}

solve();
