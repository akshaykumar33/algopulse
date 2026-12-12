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
    const m = readInt();
    const tot = n * m;
    if (n === 1 || m === 1) {
      const a = new Int32Array(tot);
      for (let i = 0; i < tot; i++) a[i] = readInt();
      let ok = true;
      for (let i = 0; i < tot; i++) {
        if (readInt() !== a[i]) ok = false;
      }
      print(ok ? 'YES' : 'NO');
      continue;
    }
    const cntE = (tot + 1) >> 1;
    const cntO = tot >> 1;
    const ae = new Int32Array(cntE);
    const ao = new Int32Array(cntO);
    const be = new Int32Array(cntE);
    const bo = new Int32Array(cntO);
    let pe = 0;
    let po = 0;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        const v = readInt();
        if (((i + j) & 1) === 0) ae[pe++] = v;
        else ao[po++] = v;
      }
    }
    pe = 0;
    po = 0;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        const v = readInt();
        if (((i + j) & 1) === 0) be[pe++] = v;
        else bo[po++] = v;
      }
    }
    ae.sort();
    ao.sort();
    be.sort();
    bo.sort();
    let ok = true;
    for (let i = 0; i < cntE; i++) {
      if (ae[i] !== be[i]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      for (let i = 0; i < cntO; i++) {
        if (ao[i] !== bo[i]) {
          ok = false;
          break;
        }
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
