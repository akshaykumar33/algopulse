const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let prev = readInt();
    let cur = prev;
    let ans = prev;
    for (let i = 1; i < n; i++) {
      const a = readInt();
      if ((a & 1) === (prev & 1)) {
        cur = a;
      } else {
        cur = cur + a > a ? cur + a : a;
      }
      if (cur > ans) ans = cur;
      prev = a;
    }
    print(ans);
  }
}

solve();
printAll();
