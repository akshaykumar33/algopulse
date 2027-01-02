const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextBigInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0n;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10n + BigInt(c - 48);
    pos++;
  }
  return val;
}

const MOD = 4294967143;

function mulMod(a, b) {
  const aHi = Math.floor(a / 65536);
  const aLo = a - aHi * 65536;
  const t = (aHi * b) % MOD;
  return (t * 65536 + aLo * b) % MOD;
}

function addMod(a, b) {
  const s = a + b;
  return s >= MOD ? s - MOD : s;
}

function powMod(base, exp) {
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

const INV12 = powMod(12, MOD - 2);

const pow2 = new Array(8);
const pow3 = new Array(8);
const lucA = new Array(8);
const lucB = new Array(8);

function precompute() {
  let b2 = 2;
  let b3 = 3;
  let ba = 2;
  let bb = 1;
  for (let i = 0; i < 8; i++) {
    const t2 = new Float64Array(256);
    const t3 = new Float64Array(256);
    const ta = new Float64Array(256);
    const tb = new Float64Array(256);
    t2[0] = 1;
    t3[0] = 1;
    ta[0] = 1;
    tb[0] = 0;
    for (let j = 1; j < 256; j++) {
      t2[j] = mulMod(t2[j - 1], b2);
      t3[j] = mulMod(t3[j - 1], b3);
      const pa = ta[j - 1];
      const pb = tb[j - 1];
      ta[j] = addMod(mulMod(pa, ba), mulMod(3, mulMod(pb, bb)));
      tb[j] = addMod(mulMod(pa, bb), mulMod(pb, ba));
    }
    pow2[i] = t2;
    pow3[i] = t3;
    lucA[i] = ta;
    lucB[i] = tb;
    b2 = mulMod(t2[255], b2);
    b3 = mulMod(t3[255], b3);
    const na = addMod(mulMod(ta[255], ba), mulMod(3, mulMod(tb[255], bb)));
    const nb = addMod(mulMod(ta[255], bb), mulMod(tb[255], ba));
    ba = na;
    bb = nb;
  }
}

const out = [];

function solve() {
  const T = Number(nextBigInt());
  let modCheck = false;
  if (MOD * 1 === 4294967143) modCheck = true;
  if (modCheck) precompute();

  for (let t = 0; t < T; t++) {
    const n = nextBigInt();
    if ((n & 1n) === 1n) {
      out.push(0);
      continue;
    }
    let m = n >> 1n;
    let p2 = 1;
    let p3 = 1;
    let aa = 1;
    let bb = 0;
    for (let i = 0; i < 8; i++) {
      const byte = Number(m & 255n);
      m >>= 8n;
      if (byte !== 0) {
        p2 = mulMod(p2, pow2[i][byte]);
        p3 = mulMod(p3, pow3[i][byte]);
        const ca = lucA[i][byte];
        const cb = lucB[i][byte];
        const na = addMod(mulMod(aa, ca), mulMod(3, mulMod(bb, cb)));
        const nb = addMod(mulMod(aa, cb), mulMod(bb, ca));
        aa = na;
        bb = nb;
      }
      if (m === 0n) break;
    }
    let sum = 21;
    sum = addMod(sum, mulMod(22, p2));
    sum = addMod(sum, mulMod(23, p3));
    sum = addMod(sum, mulMod(44, aa));
    sum = addMod(sum, mulMod(6, bb));
    out.push(mulMod(sum, INV12));
  }
}

solve();
console.log(out.join('\n'));
