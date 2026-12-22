const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let c1 = 0;
    let c2 = 0;
    let c3 = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v === 1) c1++;
      else if (v === 2) c2++;
      else c3++;
    }
    let ans = 0;
    if (c1 > 0 && (c3 >= 2 || (c1 - 1) % 2 === 0)) ans += c1;
    if (c2 > 0 && (c3 >= 2 || (c1 + 1) % 2 === 0)) ans += c2;
    if (c3 > 0 && (c3 - 1 >= 2 || c1 % 2 === 0)) ans += c3;
    print(ans);
  }
}

solve();
printAll();
