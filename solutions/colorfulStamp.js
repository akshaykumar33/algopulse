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
    let ok = true;
    let i = 0;
    while (i < n) {
      if (s[i] === 'W') {
        i++;
        continue;
      }
      let hasR = false;
      let hasB = false;
      while (i < n && s[i] !== 'W') {
        if (s[i] === 'R') hasR = true;
        else hasB = true;
        i++;
      }
      if (!hasR || !hasB) {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
