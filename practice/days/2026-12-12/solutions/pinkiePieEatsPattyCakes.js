const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const freq = new Int32Array(n + 1);
    let maxF = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      const f = ++freq[v];
      if (f > maxF) maxF = f;
    }
    let cntMax = 0;
    for (let v = 1; v <= n; v++) {
      if (freq[v] === maxF) cntMax++;
    }
    print(Math.floor((n - cntMax) / (maxF - 1)) - 1);
  }
}

solve();
printAll();
