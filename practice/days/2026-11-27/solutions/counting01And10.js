const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').split(/\s+/).filter(Boolean);
let idx = 0;
const next = () => input[idx++];
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!input.length) return;
  const T = parseInt(next(), 10);
  for (let t = 0; t < T; t++) {
    const n = BigInt(next());
    const m = n >> 1n;
    const ans = (m + 1n) + n * m * (m + 1n) / 2n - m * (m + 1n) * (2n * m + 1n) / 6n;
    print(ans.toString());
  }
}

solve();
printAll();
