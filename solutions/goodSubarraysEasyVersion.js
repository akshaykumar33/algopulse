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
    const a = readIntArray();
    let l = 1;
    let ans = 0;
    for (let r = 1; r <= n; r++) {
      const need = r - a[r - 1] + 1;
      if (need > l) l = need;
      ans += r - l + 1;
    }
    print(ans);
  }
}

solve();
printAll();
