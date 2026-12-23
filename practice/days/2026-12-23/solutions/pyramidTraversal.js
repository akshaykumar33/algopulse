'use strict';

const fs = require('fs');

const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 1000000007;
const MAXN = 50000;

function mulMod(a, b) {
  const hi = b >>> 15;
  const lo = b & 32767;
  return ((((a * hi) % MOD) * 32768) + a * lo) % MOD;
}

function powMod(base, exp) {
  let res = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) res = mulMod(res, base);
    base = mulMod(base, base);
    exp >>>= 1;
  }
  return res;
}

const fact = new Int32Array(MAXN + 1);
const invFact = new Int32Array(MAXN + 1);
fact[0] = 1;
for (let i = 1; i <= MAXN; i++) fact[i] = mulMod(fact[i - 1], i);
invFact[MAXN] = powMod(fact[MAXN], MOD - 2);
for (let i = MAXN; i >= 1; i--) invFact[i - 1] = mulMod(invFact[i], i);

function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  return mulMod(fact[n], mulMod(invFact[r], invFact[n - r]));
}

function getPos(v) {
  let r = Math.floor((Math.sqrt(8 * v + 1) - 1) / 2);
  while ((r * (r + 1)) / 2 < v) r++;
  while ((r * (r - 1)) / 2 >= v) r--;
  const c = v - (r * (r - 1)) / 2;
  return [r, c];
}

function solve() {
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const s = parseInt(data[ptr++], 10);
    const e = parseInt(data[ptr++], 10);
    const p1 = getPos(s);
    const p2 = getPos(e);
    const dr = p2[0] - p1[0];
    const dc = p2[1] - p1[1];
    out.push(nCr(dr, dc));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
