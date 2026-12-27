const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function powLE(base, exp, limit) {
  let res = 1;
  for (let i = 0; i < exp; i++) {
    if (res > Math.floor(limit / base)) return false;
    res *= base;
  }
  return true;
}

function kthRootFloor(n, k) {
  if (n < 1) return 0;
  if (k === 1) return n;
  if (k === 2) {
    let r = Math.floor(Math.sqrt(n));
    while ((r + 1) * (r + 1) <= n) r++;
    while (r * r > n) r--;
    return r;
  }
  let r = Math.floor(Math.pow(n, 1 / k));
  if (r < 1) r = 1;
  while (powLE(r + 1, k, n)) r++;
  while (!powLE(r, k, n)) r--;
  return r;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    if (n === 0) {
      print(0);
      continue;
    }
    if (n === 1) {
      print('INFINITY');
      continue;
    }
    const half = Math.floor(n / 2);
    let ans = 0;
    for (let k = 1; k <= 40; k++) {
      const hi = kthRootFloor(n, k);
      if (hi < 2) break;
      const lo = kthRootFloor(half, k);
      const start = lo + 1 > 2 ? lo + 1 : 2;
      if (hi >= start) {
        ans += hi - start + 1;
      }
    }
    print(ans);
  }
}

solve();
printAll();
