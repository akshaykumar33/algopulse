const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val;
}

function readBigInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let s = '';
  while (idx < len && buf[idx] > 32) {
    s += String.fromCharCode(buf[idx++]);
  }
  return BigInt(s);
}

const M1 = 1000000007n;
const M2 = 1000000009n;

function modPow(base, exp, mod) {
  let res = 1n;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readBigInt();
    if (n <= 1n) {
      print('0 0');
      continue;
    }
    const num = (n * (n - 1n)) >> 1n;
    const den = 2n * n - 3n;
    const a1 = ((num % M1) * modPow(den, M1 - 2n, M1)) % M1;
    const a2 = ((num % M2) * modPow(den, M2 - 2n, M2)) % M2;
    print(a1.toString() + ' ' + a2.toString());
  }
}

solve();
printAll();
