const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readLine().trim();
    const target = readLine().trim();
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (s[i] === '1') break;
      if (target[i] === '1') {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
