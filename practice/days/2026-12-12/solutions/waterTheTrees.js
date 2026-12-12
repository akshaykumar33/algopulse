const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function calc(h, n, target) {
  let ones = 0;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const d = target - h[i];
    sum += d;
    if (d % 2 !== 0) ones++;
  }
  const d1 = ones === 0 ? 0 : 2 * ones - 1;
  const d2 = 2 * Math.floor(sum / 3) + (sum % 3);
  return Math.max(d1, d2);
}

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const h = new Int32Array(n);
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      h[i] = v;
      if (v > mx) mx = v;
    }
    print(Math.min(calc(h, n, mx), calc(h, n, mx + 1)));
  }
}

solve();
printAll();
