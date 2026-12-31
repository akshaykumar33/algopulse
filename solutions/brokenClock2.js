'use strict';

const fs = require('fs');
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

function nextBigInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let v = 0n;
  while (pos < len && buf[pos] > 32) {
    v = v * 10n + BigInt(buf[pos++] - 48);
  }
  return v;
}

const MOD = 1000000007;

function mulMod(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  return (((ah * b) % MOD) * 32768 + al * b) % MOD;
}

function powMod(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mulMod(res, b);
    b = mulMod(b, b);
    e >>>= 1;
  }
  return res;
}

function chebyshev(c, t) {
  let a = 1;
  let b = c;
  const hi = Number(t >> 30n);
  const lo = Number(t & 1073741823n);
  if (hi > 0) {
    const msb = 31 - Math.clz32(hi);
    for (let i = msb; i >= 0; i--) {
      let na = 2 * mulMod(a, a) - 1;
      if (na < 0) na += MOD;
      else if (na >= MOD) na -= MOD;
      let nb = 2 * mulMod(a, b) - c;
      if (nb < 0) nb += MOD;
      else if (nb >= MOD) nb -= MOD;
      if ((hi >>> i) & 1) {
        let nc = 2 * mulMod(b, b) - 1;
        if (nc < 0) nc += MOD;
        else if (nc >= MOD) nc -= MOD;
        a = nb;
        b = nc;
      } else {
        a = na;
        b = nb;
      }
    }
    for (let i = 29; i >= 0; i--) {
      let na = 2 * mulMod(a, a) - 1;
      if (na < 0) na += MOD;
      else if (na >= MOD) na -= MOD;
      let nb = 2 * mulMod(a, b) - c;
      if (nb < 0) nb += MOD;
      else if (nb >= MOD) nb -= MOD;
      if ((lo >>> i) & 1) {
        let nc = 2 * mulMod(b, b) - 1;
        if (nc < 0) nc += MOD;
        else if (nc >= MOD) nc -= MOD;
        a = nb;
        b = nc;
      } else {
        a = na;
        b = nb;
      }
    }
  } else {
    const msb = 31 - Math.clz32(lo);
    for (let i = msb; i >= 0; i--) {
      let na = 2 * mulMod(a, a) - 1;
      if (na < 0) na += MOD;
      else if (na >= MOD) na -= MOD;
      let nb = 2 * mulMod(a, b) - c;
      if (nb < 0) nb += MOD;
      else if (nb >= MOD) nb -= MOD;
      if ((lo >>> i) & 1) {
        let nc = 2 * mulMod(b, b) - 1;
        if (nc < 0) nc += MOD;
        else if (nc >= MOD) nc -= MOD;
        a = nb;
        b = nc;
      } else {
        a = na;
        b = nb;
      }
    }
  }
  return a;
}

function solve() {
  const T = nextInt();
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    const l = nextInt();
    const d = nextInt();
    const t = nextBigInt();
    const c = mulMod(d % MOD, powMod(l % MOD, MOD - 2));
    const val = mulMod(l % MOD, chebyshev(c, t));
    out[tc] = val.toString();
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
