const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [n, p] = readIntArray();
  let ans = -1;
  for (let k = 1; k <= 60; k++) {
    let m = n - k * p;
    if (m < k) continue;
    let cnt = 0;
    while (m > 0) {
      cnt += m % 2;
      m = Math.floor(m / 2);
    }
    if (cnt <= k) {
      ans = k;
      break;
    }
  }
  print(ans);
}

solve();
printAll();
