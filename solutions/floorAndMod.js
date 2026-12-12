const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const x = readInt();
    const y = readInt();
    let ans = 0;
    for (let k = 1; k * (k + 2) <= x; k++) {
      const hi = Math.min(y, Math.floor(x / k) - 1);
      if (hi >= k + 1) {
        ans += hi - k;
      }
    }
    print(ans);
  }
}

solve();
printAll();
