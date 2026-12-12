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
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    for (let i = 0; i < q; i++) {
      const type = readInt();
      if (type === 1) {
        const u = readInt() - 1;
        a[u] = readInt();
      } else {
        const l = readInt() - 1;
        const r = readInt() - 1;
        const m = r - l + 1;
        const mid = l + (m >> 1);
        if (m === 1) {
          print(a[l]);
        } else if ((m & 1) === 0) {
          print(a[mid - 1] > a[mid] ? a[mid - 1] : a[mid]);
        } else {
          const mx = a[mid - 1] > a[mid + 1] ? a[mid - 1] : a[mid + 1];
          print(a[mid] < mx ? a[mid] : mx);
        }
      }
    }
  }
}

solve();
printAll();
