const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const pos = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      pos[readInt()] = i;
    }
    let ans = 0;
    for (let v = 1; v < n; v++) {
      if (pos[v + 1] < pos[v]) ans++;
    }
    print(ans);
  }
}

solve();
printAll();
