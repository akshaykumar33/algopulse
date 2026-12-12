const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const c = readInt();
  const a = new Int32Array(n - 1);
  const b = new Int32Array(n - 1);
  for (let i = 0; i < n - 1; i++) a[i] = readInt();
  for (let i = 0; i < n - 1; i++) b[i] = readInt();
  let d0 = 0;
  let d1 = c;
  const res = new Int32Array(n);
  res[0] = 0;
  for (let i = 0; i < n - 1; i++) {
    const bestPrev = d0 < d1 ? d0 : d1;
    const nd0 = bestPrev + a[i];
    const elevPrev = d0 + c < d1 ? d0 + c : d1;
    const nd1 = elevPrev + b[i];
    d0 = nd0;
    d1 = nd1;
    res[i + 1] = d0 < d1 ? d0 : d1;
  }
  print(res.join(' '));
}

solve();
printAll();
