const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX = 100000;
const binDec = [];
for (let mask = 2; mask < 32; mask++) {
  let num = 0;
  for (let b = 4; b >= 0; b--) {
    num = num * 10 + ((mask >> b) & 1);
  }
  if (num <= MAX) binDec.push(num);
}
binDec.push(100000);

const ok = new Uint8Array(MAX + 1);
ok[1] = 1;
for (let i = 1; i <= MAX; i++) {
  if (ok[i] === 0) continue;
  for (let j = 0; j < binDec.length; j++) {
    const next = i * binDec[j];
    if (next > MAX) break;
    ok[next] = 1;
  }
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    print(ok[n] === 1 ? 'YES' : 'NO');
  }
}

solve();
printAll();
