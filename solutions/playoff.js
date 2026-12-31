const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readToken = () => input[inputIndex++];
const readInt = () => parseInt(readToken(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const s = readToken();
  let c0 = 0;
  let c1 = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === '0') c0++;
    else c1++;
  }
  const lo = 1 << c1;
  const hi = (1 << n) - (1 << c0) + 1;
  const res = new Int32Array(hi - lo + 1);
  for (let x = lo; x <= hi; x++) res[x - lo] = x;
  print(res.join(' '));
}

solve();
printAll();
