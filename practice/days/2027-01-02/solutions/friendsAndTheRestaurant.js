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
    const x = readIntArray();
    const y = readIntArray();
    const d = new Array(n);
    for (let i = 0; i < n; i++) d[i] = y[i] - x[i];
    d.sort((a, b) => a - b);
    let l = 0;
    let r = n - 1;
    let ans = 0;
    while (l < r) {
      if (d[l] + d[r] >= 0) {
        ans++;
        l++;
        r--;
      } else {
        l++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
