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
    let sumMod2 = 0;
    let c1 = 0;
    let c2 = 0;
    for (let i = 0; i < n; i++) {
      const x = readInt();
      sumMod2 ^= x & 1;
      if (x === 1) c1++;
      else if (x === 2) c2++;
    }
    let chef = false;
    if (n === 2 || c1 === 0) {
      chef = sumMod2 === 1;
    } else if (c1 === 1) {
      chef = sumMod2 === 1 || (c2 >= 1 && (n & 1) === 1);
    } else {
      chef = (sumMod2 ^ (n & 1)) === 1;
    }
    print(chef ? 'CHEF' : 'CHEFINA');
  }
}

solve();
printAll();
