const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    const b = readIntArray();
    const target = b[n];
    let ops = 1;
    let bestExtra = Infinity;
    for (let i = 0; i < n; i++) {
      const x = a[i];
      const y = b[i];
      ops += Math.abs(x - y);
      const lo = x < y ? x : y;
      const hi = x < y ? y : x;
      let extra;
      if (target >= lo && target <= hi) extra = 0;
      else if (target < lo) extra = lo - target;
      else extra = target - hi;
      if (extra < bestExtra) bestExtra = extra;
    }
    print(ops + bestExtra);
  }
}

solve();
printAll();
