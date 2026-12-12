const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    let prev = readInt();
    let first = prev;
    let ans = 0;
    for (let i = 1; i < n; i++) {
      const cur = readInt();
      if (cur < prev) {
        const diff = prev - cur;
        ans += diff;
        first -= diff;
      } else {
        ans += cur - prev;
      }
      prev = cur;
    }
    ans += Math.abs(first);
    print(ans);
  }
}

solve();
printAll();
