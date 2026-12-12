const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

function nextBigInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return BigInt(input.slice(start, pos));
}

const MOD = 1000000007;

function mulMod(a, b) {
  return (((a >>> 15) * b) % MOD * 32768 + (a & 32767) * b) % MOD;
}

function matMul(A, B) {
  const C = new Int32Array(9);
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) {
      const aik = A[i * 3 + k];
      if (aik === 0) continue;
      for (let j = 0; j < 3; j++) {
        C[i * 3 + j] = (C[i * 3 + j] + mulMod(aik, B[k * 3 + j])) % MOD;
      }
    }
  }
  return C;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const maxBit = 52;
  const mPow = new Array(maxBit);
  const p2 = new Int32Array(maxBit);
  mPow[0] = new Int32Array([1, 1, 1, 1, 0, 0, 0, 1, 0]);
  p2[0] = 2;
  for (let b = 1; b < maxBit; b++) {
    mPow[b] = matMul(mPow[b - 1], mPow[b - 1]);
    p2[b] = mulMod(p2[b - 1], p2[b - 1]);
  }
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    let n = nextBigInt();
    if (n < 3n) {
      print(0);
      continue;
    }
    let v0 = 4;
    let v1 = 2;
    let v2 = 1;
    let tot = 1;
    let bit = 0;
    while (n > 0n) {
      if ((n & 1n) === 1n) {
        const M = mPow[bit];
        const nv0 = (mulMod(M[0], v0) + mulMod(M[1], v1) + mulMod(M[2], v2)) % MOD;
        const nv1 = (mulMod(M[3], v0) + mulMod(M[4], v1) + mulMod(M[5], v2)) % MOD;
        const nv2 = (mulMod(M[6], v0) + mulMod(M[7], v1) + mulMod(M[8], v2)) % MOD;
        v0 = nv0;
        v1 = nv1;
        v2 = nv2;
        tot = mulMod(tot, p2[bit]);
      }
      n >>= 1n;
      bit++;
    }
    print((tot - v2 + MOD) % MOD);
  }
}

solve();
printAll();
