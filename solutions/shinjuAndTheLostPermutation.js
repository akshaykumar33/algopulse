const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const c = readIntArray();
    let ones = 0;
    let pos = -1;
    for (let i = 0; i < n; i++) {
      if (c[i] === 1) {
        ones++;
        pos = i;
      }
    }
    if (ones !== 1) {
      print('NO');
      continue;
    }
    let ok = true;
    for (let k = 0; k < n; k++) {
      const cur = c[(pos + k) % n];
      const next = c[(pos + k + 1) % n];
      if (next - cur > 1) {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
