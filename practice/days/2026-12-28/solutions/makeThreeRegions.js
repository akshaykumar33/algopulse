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
    const r0 = readLine().trim();
    const r1 = readLine().trim();
    let ans = 0;
    for (let c = 1; c < n - 1; c++) {
      if (
        r0[c] === '.' &&
        r0[c - 1] === '.' &&
        r0[c + 1] === '.' &&
        r1[c] === '.' &&
        r1[c - 1] === 'x' &&
        r1[c + 1] === 'x'
      ) {
        ans++;
      }
      if (
        r1[c] === '.' &&
        r1[c - 1] === '.' &&
        r1[c + 1] === '.' &&
        r0[c] === '.' &&
        r0[c - 1] === 'x' &&
        r0[c + 1] === 'x'
      ) {
        ans++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
