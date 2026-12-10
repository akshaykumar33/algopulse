const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

function nextBigInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && data.charCodeAt(pos) > 32) pos++;
  return BigInt(data.slice(start, pos));
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextBigInt();
    const m = nextBigInt();
    const e = (n * (n - 1n)) >> 1n;
    const z = e - m;

    let wMin = n - 1n - z;
    if (wMin < 0n) wMin = 0n;

    let lo = 1n;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1n;
      if ((mid * (mid - 1n)) >> 1n >= z) hi = mid;
      else lo = mid + 1n;
    }
    const wMax = n - lo;
    const ans = ((wMin + wMax) * (wMax - wMin + 1n)) >> 1n;
    print(ans.toString());
  }
}

solve();
printAll();
