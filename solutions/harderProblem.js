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
    const used = new Uint8Array(n + 1);
    const res = new Int32Array(n);
    let cur = 1;
    for (let i = 0; i < n; i++) {
      const x = readInt();
      if (!used[x]) {
        used[x] = 1;
        res[i] = x;
      } else {
        while (used[cur]) cur++;
        used[cur] = 1;
        res[i] = cur;
      }
    }
    print(res.join(' '));
  }
}

solve();
printAll();
