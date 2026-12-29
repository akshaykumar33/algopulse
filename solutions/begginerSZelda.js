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
    const deg = new Int32Array(n + 1);
    for (let i = 0; i < n - 1; i++) {
      deg[readInt()]++;
      deg[readInt()]++;
    }
    let leaves = 0;
    for (let i = 1; i <= n; i++) {
      if (deg[i] === 1) leaves++;
    }
    print((leaves + 1) >> 1);
  }
}

solve();
printAll();
