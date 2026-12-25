const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const x = readInt();
  const y = readInt();
  const t = readInt();
  const d = readInt();
  if (x * t >= d + y * t) {
    print('YES');
  } else {
    print('NO');
  }
}

solve();
printAll();
