const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function next() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return '';
  const start = pos;
  while (pos < len && buf.charCodeAt(pos) > 32) pos++;
  return buf.slice(start, pos);
}

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = nextInt();
  const m = nextInt();
  const pVals = new Array(n);
  const mBig = BigInt(m);
  let maxNeed = 0;
  for (let i = 0; i < n; i++) {
    const x = BigInt(next());
    pVals[i] = x;
    if (x + 1n < mBig) {
      const v = Number(x) + 1;
      if (v > maxNeed) maxNeed = v;
    }
  }
  if (m === 1) {
    print(0);
    return;
  }
  const fact = new Int32Array(maxNeed + 1);
  fact[0] = 1;
  for (let i = 1; i <= maxNeed; i++) {
    fact[i] = (fact[i - 1] * i) % m;
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const x = pVals[i];
    const fPart = x + 1n < mBig ? fact[Number(x) + 1] : 0;
    let a, b, c;
    if ((x & 1n) === 0n) {
      a = Number((x >> 1n) % mBig);
      b = Number(x % mBig);
      c = Number((x + 1n) % mBig);
    } else {
      a = Number(x % mBig);
      b = a;
      c = Number(((x + 1n) >> 1n) % mBig);
    }
    const tPart = (((a * b) % m) * c) % m;
    const cur = (fPart - 1 + tPart + m) % m;
    ans = (ans + cur) % m;
  }
  print(ans);
}

solve();
printAll();
