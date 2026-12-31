const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let sum = 0;
    let neg = 0;
    let mn = Infinity;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v < 0) neg++;
      const av = v < 0 ? -v : v;
      sum += av;
      if (av < mn) mn = av;
    }
    if (neg % 2 === 1) sum -= 2 * mn;
    print(sum);
  }
}

solve();
printAll();
