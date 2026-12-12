const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const a = readInt();
    const b = readInt();
    const lim = Math.min(89445, Math.max(a, b));
    let ans = a + b;
    for (let m = 1; m <= lim; m++) {
      const cost = m - 1 + Math.ceil(a / m) + Math.ceil(b / m);
      if (cost < ans) ans = cost;
    }
    print(ans);
  }
}

solve();
printAll();
