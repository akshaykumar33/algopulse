const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [r, g, b] = readIntArray();
  let ans = 0;
  for (let k = 0; k <= 2; k++) {
    if (k > r || k > g || k > b) break;
    ans = Math.max(ans, k + Math.floor((r - k) / 3) + Math.floor((g - k) / 3) + Math.floor((b - k) / 3));
  }
  print(ans);
}

solve();
printAll();
