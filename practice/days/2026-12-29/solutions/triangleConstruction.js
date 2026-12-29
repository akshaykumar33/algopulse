const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  let sum = 0;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    const a = readInt();
    sum += a;
    if (a > mx) mx = a;
  }
  const ans = Math.min(Math.floor(sum / 3), sum - mx);
  print(ans);
}

solve();
printAll();
