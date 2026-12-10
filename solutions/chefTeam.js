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
  let start = pos;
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
    let k = nextBigInt();
    if (k > n) {
      print('0');
      continue;
    }
    const diff = n - k;
    if (diff < k) k = diff;
    let res = 1n;
    for (let i = 0n; i < k; i++) {
      res = (res * (n - i)) / (i + 1n);
    }
    print(res.toString());
  }
}

solve();
printAll();
