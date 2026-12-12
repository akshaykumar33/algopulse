const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let neg = false;
  if (ptr < len && buf.charCodeAt(ptr) === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return neg ? -res : res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 1000000007;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    let ans = 0;
    if (n === 1) {
      ans = m === 0 ? 1 : 0;
    } else if (n === 2) {
      ans = m === 1 ? 1 : 0;
    } else if (n === 3) {
      ans = m === 3 ? 1 : 0;
    } else if (n === 4) {
      if (m === 4) ans = 3;
      else if (m === 5) ans = 6;
      else if (m === 6) ans = 1;
    } else {
      if (m === 2 * n - 4 || m === 2 * n - 3) {
        ans = (n * (n - 1)) / 2;
      }
    }
    print(ans % MOD);
  }
}

solve();
printAll();
