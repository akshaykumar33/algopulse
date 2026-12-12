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
    readInt();
    const k = readInt();
    const p = readInt();
    const cuts = new Set();
    for (let i = 0; i < k; i++) {
      readInt();
      cuts.add(readInt());
    }
    let ok = true;
    for (let i = 0; i < p; i++) {
      readInt();
      if (!cuts.has(readInt())) ok = false;
    }
    print(ok ? 'Yes' : 'No');
  }
}

solve();
printAll();
