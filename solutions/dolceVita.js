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
    const [n, x] = readIntArray();
    const a = readIntArray();
    a.sort((u, v) => u - v);
    let pref = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      pref += a[i];
      if (pref > x) break;
      const k = i + 1;
      ans += Math.floor((x - pref) / k) + 1;
    }
    print(ans);
  }
}

solve();
printAll();
