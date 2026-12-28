const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readNum = () => Number(tokens[ptr++]);
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readNum();
    const m = readNum();
    const k = readInt();
    const totR = (n * (n + 1)) / 2;
    const totC = (m * (m + 1)) / 2;
    let ans = 0;
    for (let i = 0; i < k; i++) {
      const x = readNum() - 1;
      const r = Math.floor(x / m) + 1;
      const c = (x % m) + 1;
      const pr = (r * (n - r + 1)) / totR;
      const pc = (c * (m - c + 1)) / totC;
      ans += pr * pc;
    }
    print(ans.toFixed(12));
  }
}

solve();
printAll();
