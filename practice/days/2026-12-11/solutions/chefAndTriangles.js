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

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const n = nextInt();
  const L = nextBigInt();
  const R = nextBigInt();
  const a = new BigUint64Array(n);
  for (let i = 0; i < n; i++) a[i] = nextBigInt();
  if (n < 2) {
    print(0);
    return;
  }
  a.sort();
  let curL = a[n - 1] - a[n - 2] + 1n;
  let curR = a[n - 1] + a[n - 2] - 1n;
  let ans = 0n;
  for (let i = n - 3; i >= 0; i--) {
    const l = a[i + 1] - a[i] + 1n;
    const r = a[i + 1] + a[i] - 1n;
    if (r >= curL - 1n) {
      if (l < curL) curL = l;
    } else {
      const lo = curL > L ? curL : L;
      const hi = curR < R ? curR : R;
      if (lo <= hi) ans += hi - lo + 1n;
      curL = l;
      curR = r;
    }
  }
  const lo = curL > L ? curL : L;
  const hi = curR < R ? curR : R;
  if (lo <= hi) ans += hi - lo + 1n;
  print(ans.toString());
}

solve();
printAll();
