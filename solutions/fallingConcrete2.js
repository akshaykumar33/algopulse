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
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      b[i] = readInt() - (i + 1);
    }
    b.sort();
    let best = 1;
    let cur = 1;
    for (let i = 1; i < n; i++) {
      if (b[i] === b[i - 1]) continue;
      if (b[i] === b[i - 1] + 1) {
        cur++;
        if (cur > best) best = cur;
      } else {
        cur = 1;
      }
    }
    print(best);
  }
}

solve();
printAll();
