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

const POW10 = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000];
const BPOW10 = POW10.map(BigInt);

function modPow(base, exp, mod) {
  let res = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e = Math.floor(e / 2);
  }
  return res;
}

const SCALE = 10n ** 22n;
const THRESH = 10n ** 25n;

function trimHigh(x) {
  while (x >= THRESH) x /= 1000n;
  return x;
}

function firstK(n, k) {
  let res = SCALE;
  let base = BigInt(n);
  let e = n;
  while (base < SCALE) base *= 10n;
  while (e > 0) {
    if (e & 1) {
      res = (res * base) / SCALE;
      while (res >= SCALE * 10n) res /= 10n;
    }
    e = Math.floor(e / 2);
    if (e > 0) {
      base = (base * base) / SCALE;
      while (base >= SCALE * 10n) base /= 10n;
    }
  }
  const s = trimHigh(res).toString();
  return s.slice(0, k);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const first = firstK(n, k);
    const mod = BPOW10[k];
    const last = modPow(BigInt(n), n, mod).toString().padStart(k, '0');
    print(first + ' ' + last);
  }
}

solve();
printAll();
