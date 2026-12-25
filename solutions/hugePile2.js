const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    let lo = n;
    let hi = n;
    let ans = -1;
    for (let step = 0; step <= 32; step++) {
      if (k === lo || k === hi) {
        ans = step;
        break;
      }
      if (k > hi || hi === 0) {
        break;
      }
      lo = Math.floor(lo / 2);
      hi = Math.floor((hi + 1) / 2);
    }
    print(ans);
  }
}

solve();
printAll();
