const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let idx = 0;

const readLine = () => input[idx++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const g = [];
    for (let i = 0; i < n; i++) g.push(readLine().trim());
    let ans = 0;
    const rows = Math.floor(n / 2);
    const cols = Math.ceil(n / 2);
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        let ones = 0;
        if (g[i][j] === '1') ones++;
        if (g[j][n - 1 - i] === '1') ones++;
        if (g[n - 1 - i][n - 1 - j] === '1') ones++;
        if (g[n - 1 - j][i] === '1') ones++;
        ans += ones < 4 - ones ? ones : 4 - ones;
      }
    }
    print(ans);
  }
}

solve();
printAll();
