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
    const used = new Uint8Array(n + 2);
    const p = new Int32Array(n);
    let mex = 0;
    for (let i = 0; i < n; i++) {
      const a = readInt();
      if (a > 0) {
        p[i] = mex;
        used[mex] = 1;
        while (used[mex]) mex++;
      } else {
        const val = mex - a;
        p[i] = val;
        used[val] = 1;
      }
    }
    print(p.join(' '));
  }
}

solve();
printAll();
