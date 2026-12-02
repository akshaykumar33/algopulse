const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);
const readBigInt = () => BigInt(tokens[idx++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const n = readInt();
  const m = readBigInt();
  const a = new Array(n);
  const b = new Array(n);
  for (let i = 0; i < n; i++) a[i] = readBigInt();
  for (let i = 0; i < n; i++) b[i] = readBigInt();
  const prod = new Array(n);
  let hi = 0n;
  for (let i = 0; i < n; i++) {
    prod[i] = a[i] * b[i];
    if (prod[i] > hi) hi = prod[i];
  }
  let lo = 0n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1n;
    let need = 0n;
    for (let i = 0; i < n; i++) {
      if (prod[i] > mid) {
        need += a[i] - mid / b[i];
        if (need > m) break;
      }
    }
    if (need <= m) {
      hi = mid;
    } else {
      lo = mid + 1n;
    }
  }
  print(lo.toString());
}

solve();
printAll();
