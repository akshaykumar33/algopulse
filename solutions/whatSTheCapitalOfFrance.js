const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let mn = 2000000000;
    let mx = -1;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
    if (mn === mx) {
      print(mx);
    } else {
      const h = 31 - Math.clz32(mn ^ mx);
      print((mx | ((1 << (h + 1)) - 1)) >>> 0);
    }
  }
}

solve();
printAll();
