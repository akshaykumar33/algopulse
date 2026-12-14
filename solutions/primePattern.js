const fs = require('fs');
const s = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = s.length;

function readInt() {
  while (ptr < len && s.charCodeAt(ptr) <= 32) ptr++;
  let sign = 1;
  if (ptr < len && s.charCodeAt(ptr) === 45) {
    sign = -1;
    ptr++;
  }
  let res = 0;
  while (ptr < len) {
    const c = s.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res * sign;
}

const SMALL = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
const BASES = [2n, 3n, 5n, 7n, 11n, 13n, 17n];

function modPow(base, exp, mod) {
  let res = 1n;
  base %= mod;
  while (exp > 0n) {
    if (exp & 1n) res = (res * base) % mod;
    base = (base * base) % mod;
    exp >>= 1n;
  }
  return res;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 0; i < SMALL.length; i++) {
    const p = SMALL[i];
    if (n === p) return true;
    if (n % p === 0) return false;
  }
  if (n < 59 * 59) return true;
  const bn = BigInt(n);
  let d = bn - 1n;
  let r = 0;
  while ((d & 1n) === 0n) {
    d >>= 1n;
    r++;
  }
  for (let i = 0; i < BASES.length; i++) {
    const a = BASES[i];
    if (a >= bn) break;
    let x = modPow(a, d, bn);
    if (x === 1n || x === bn - 1n) continue;
    let comp = true;
    for (let j = 1; j < r; j++) {
      x = (x * x) % bn;
      if (x === bn - 1n) {
        comp = false;
        break;
      }
    }
    if (comp) return false;
  }
  return true;
}

function spiralNum(x, y) {
  if (x === 0 && y === 0) return 0;
  if (y <= 0 && y + 1 <= x && x <= -y + 1) {
    const c = -y;
    return 4 * c * c + 3 * c + x;
  }
  if (x > 0 && -x + 2 <= y && y <= x) {
    const c = x - 1;
    return 4 * c * c + 5 * c + 1 + y;
  }
  if (y > 0 && -y <= x && x <= y - 1) {
    const c = y - 1;
    return 4 * c * c + 7 * c + 3 - x;
  }
  const c = -x - 1;
  return 4 * c * c + 9 * c + 5 - y;
}

function nearestPrimeDist(x, y) {
  const ans = Math.abs(x - 1) + Math.abs(y - 1);
  if (ans === 0) return 0;
  const startD = ((x + y) & 1) ? 0 : 1;
  for (let d = startD; d < ans; d += 2) {
    if (d === 0) {
      if (isPrime(spiralNum(x, y))) return 0;
      continue;
    }
    for (let dx = 0; dx <= d; dx++) {
      const dy = d - dx;
      if (isPrime(spiralNum(x + dx, y + dy))) return d;
      if (dx !== 0 && isPrime(spiralNum(x - dx, y + dy))) return d;
      if (dy !== 0) {
        if (isPrime(spiralNum(x + dx, y - dy))) return d;
        if (dx !== 0 && isPrime(spiralNum(x - dx, y - dy))) return d;
      }
    }
  }
  return ans;
}

const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const x = readInt();
    const y = readInt();
    output.push(nearestPrimeDist(x, y));
  }
}

solve();
console.log(output.join('\n'));
