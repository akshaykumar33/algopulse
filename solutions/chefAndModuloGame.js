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

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const p = readInt();
    if (n <= 2) {
      const bp = BigInt(p);
      print((bp * bp * bp).toString());
    } else {
      const m = (n - 1) >> 1;
      const a = BigInt(p - m);
      const b = BigInt(p - n);
      print((a * a + b * (a + b)).toString());
    }
  }
}

solve();
printAll();
