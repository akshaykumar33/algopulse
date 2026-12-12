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
    const off = new Int32Array(n);
    let p = 0;
    if (n % 6 !== 0) {
      for (let i = 0; i < n / 2; i++) {
        off[p++] = i;
        off[p++] = n - 1 - i;
      }
    } else {
      for (let i = 0; i < n; i += 2) off[p++] = i;
      for (let i = 1; i < n; i += 2) off[p++] = i;
    }
    const row = new Array(n);
    for (let i = 0; i < n; i++) {
      const o = off[i];
      for (let j = 0; j < n; j++) {
        row[j] = ((j + o) % n) + 1;
      }
      print(row.join(' '));
    }
  }
}

solve();
printAll();
