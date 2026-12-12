const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  const cntA = new Int32Array(200005);
  const cntB = new Int32Array(200005);
  const A = new Int32Array(200005);
  const B = new Int32Array(200005);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    for (let i = 0; i < n; i++) {
      const a = readInt();
      const b = readInt();
      A[i] = a;
      B[i] = b;
      cntA[a]++;
      cntB[b]++;
    }
    let bad = 0;
    for (let i = 0; i < n; i++) {
      bad += (cntA[A[i]] - 1) * (cntB[B[i]] - 1);
    }
    for (let i = 0; i < n; i++) {
      cntA[A[i]] = 0;
      cntB[B[i]] = 0;
    }
    let total = (n * (n - 1)) / 2;
    if (total % 3 === 0) total = (total / 3) * (n - 2);
    else total = total * ((n - 2) / 3);
    print(total - bad);
  }
}

solve();
printAll();
