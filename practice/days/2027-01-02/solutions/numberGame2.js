const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function canWin(a, k) {
  let l = 0;
  let r = a.length - 1;
  for (let i = 1; i <= k; i++) {
    const x = k - i + 1;
    while (r >= l && a[r] > x) r--;
    if (r < l) return false;
    r--;
    if (l <= r) l++;
  }
  return true;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    a.sort((x, y) => x - y);
    let ans = 0;
    for (let k = n; k >= 1; k--) {
      if (canWin(a, k)) {
        ans = k;
        break;
      }
    }
    print(ans);
  }
}

solve();
printAll();
