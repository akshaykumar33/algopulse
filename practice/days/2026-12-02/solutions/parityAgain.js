const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readInt = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function popParity(x) {
  let p = 0;
  while (x > 0) {
    p ^= x & 1;
    x >>= 1;
  }
  return p;
}

function solve() {
  const T = readInt();
  const basis = new Int32Array(20);
  for (let t = 0; t < T; t++) {
    const q = readInt();
    basis.fill(0);
    let e = 0;
    let o = 0;
    for (let i = 0; i < q; i++) {
      let x = readInt();
      const par = popParity(x);
      let added = false;
      for (let b = 17; b >= 0; b--) {
        if ((x >> b) & 1) {
          if (basis[b] === 0) {
            basis[b] = x;
            added = true;
            break;
          }
          x ^= basis[b];
        }
      }
      if (added) {
        if (par === 0) {
          e = 2 * e + 1;
          o = 2 * o;
        } else {
          const ne = e + o;
          const no = e + o + 1;
          e = ne;
          o = no;
        }
      }
      print(e + ' ' + o);
    }
  }
}

solve();
printAll();
