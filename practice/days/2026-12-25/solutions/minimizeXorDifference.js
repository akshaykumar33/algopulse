const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    let a = readInt();
    let b = readInt();
    if (a === b) {
      print(0);
      continue;
    }
    if (a < b) {
      const tmp = a;
      a = b;
      b = tmp;
    }
    const msb = 31 - Math.clz32(a ^ b);
    let x = 0;
    for (let i = 0; i < msb; i++) {
      if (((a >> i) & 1) === 1 && ((b >> i) & 1) === 0) {
        x |= 1 << i;
      }
    }
    print(x);
  }
}

solve();
printAll();
