const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
function mulMod(a, b, p) {
  const ah = a >>> 15;
  const al = a & 32767;
  return (((ah * b) % p) * 32768 + al * b) % p;
}
const MAXK = 100;
const C = new Array(MAXK + 1);
for (let i = 0; i <= MAXK; i++) C[i] = new Int32Array(i + 1);
function buildC(k, p) {
  for (let i = 0; i <= k; i++) {
    C[i][0] = 1 % p;
    C[i][i] = 1 % p;
    for (let j = 1; j < i; j++) {
      let v = C[i - 1][j - 1] + C[i - 1][j];
      if (v >= p) v -= p;
      C[i][j] = v;
    }
  }
}
function solveSum(n, k, p) {
  const s = new Int32Array(k + 1);
  const nxt = new Int32Array(k + 1);
  const mPow = new Int32Array(k + 1);
  let bit = 30;
  while (bit > 0 && ((n >>> bit) & 1) === 0) bit--;
  for (let r = 0; r <= k; r++) s[r] = 1 % p;
  let cur = 1;
  for (let b = bit - 1; b >= 0; b--) {
    mPow[0] = 1 % p;
    const cm = cur % p;
    for (let r = 1; r <= k; r++) mPow[r] = mulMod(mPow[r - 1], cm, p);
    for (let r = 0; r <= k; r++) {
      let acc = s[r];
      const cr = C[r];
      for (let j = 0; j <= r; j++) {
        const term = mulMod(mulMod(cr[j], mPow[r - j], p), s[j], p);
        acc += term;
        if (acc >= p) acc -= p;
      }
      nxt[r] = acc;
    }
    cur *= 2;
    for (let r = 0; r <= k; r++) s[r] = nxt[r];
    if ((n >>> b) & 1) {
      cur++;
      const np = cur % p;
      let pw = 1 % p;
      for (let r = 0; r <= k; r++) {
        let v = s[r] + pw;
        if (v >= p) v -= p;
        s[r] = v;
        pw = mulMod(pw, np, p);
      }
    }
  }
  return s[k];
}
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const p = +data[ptr++];
  if (p === 1) {
    out.push(0);
    continue;
  }
  buildC(k, p);
  out.push(solveSum(n, k, p));
}
console.log(out.join('\n'));
