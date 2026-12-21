const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 1000000007n;

function modPow(base, exp) {
  let res = 1n;
  let b = base % MOD;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return res;
}

function matMul(A, B, size) {
  const C = Array.from({ length: size }, () => new Array(size).fill(0n));
  for (let i = 0; i < size; i++) {
    const ai = A[i];
    const ci = C[i];
    for (let k = 0; k < size; k++) {
      const aik = ai[k];
      if (aik === 0n) continue;
      const bk = B[k];
      for (let j = 0; j < size; j++) {
        ci[j] += aik * bk[j];
      }
    }
    for (let j = 0; j < size; j++) {
      ci[j] %= MOD;
    }
  }
  return C;
}

function matVec(A, v, size) {
  const res = new Array(size).fill(0n);
  for (let i = 0; i < size; i++) {
    let sum = 0n;
    const ai = A[i];
    for (let j = 0; j < size; j++) {
      sum += ai[j] * v[j];
    }
    res[i] = sum % MOD;
  }
  return res;
}

function compatible(m1, m2, a) {
  for (let i = 0; i < a - 1; i++) {
    const b1 = (m1 >> i) & 1;
    const b2 = (m1 >> (i + 1)) & 1;
    const c1 = (m2 >> i) & 1;
    const c2 = (m2 >> (i + 1)) & 1;
    if (b1 === b2 && b1 === c1 && b1 === c2) return false;
  }
  return true;
}

function solve() {
  const a = Number(input[ptr++]);
  const b = BigInt(input[ptr++]);
  if (a === 1) {
    console.log(modPow(2n, b).toString());
    return;
  }
  const S = 1 << (a - 1);
  const full = (1 << a) - 1;
  const T = Array.from({ length: S }, () => new Array(S).fill(0n));
  for (let m1 = 0; m1 < S; m1++) {
    for (let m2 = 0; m2 < S; m2++) {
      let cnt = 0n;
      if (compatible(m1, m2, a)) cnt++;
      if (compatible(m1, m2 ^ full, a)) cnt++;
      T[m1][m2] = cnt;
    }
  }
  let v = new Array(S).fill(1n);
  let e = b - 1n;
  let base = T;
  while (e > 0n) {
    if (e & 1n) v = matVec(base, v, S);
    e >>= 1n;
    if (e > 0n) base = matMul(base, base, S);
  }
  let sum = 0n;
  for (let i = 0; i < S; i++) sum += v[i];
  console.log(((sum * 2n) % MOD).toString());
}

solve();
