const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);
const readBig = () => BigInt(data[ptr++]);

const output = [];

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const N = readInt();
    let ans = 0n;
    let sum = 0n;
    for (let i = 0; i < N; i++) {
      const a = readBig();
      sum += a;
      ans |= a | sum;
    }
    output.push(ans.toString());
  }
  console.log(output.join('\n'));
}

solve();
