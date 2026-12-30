'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data[0]) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const b = readInt();
    const ans = n - Math.floor((n - 1) / b);
    print(ans);
  }
}

solve();
printAll();
