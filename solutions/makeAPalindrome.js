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
    const [n, k] = readIntArray();
    const a = readIntArray();
    if (k === 1) {
      print('YES');
      continue;
    }
    const s = a.slice().sort((x, y) => x - y);
    const v = s[k - 1];
    const b = [];
    for (let i = 0; i < n; i++) {
      if (a[i] <= v) b.push(a[i]);
    }
    let l = 0;
    let r = b.length - 1;
    let kept = 0;
    let ok = true;
    while (l <= r) {
      if (b[l] === b[r]) {
        kept += l === r ? 1 : 2;
        l++;
        r--;
      } else if (b[l] === v) {
        l++;
      } else if (b[r] === v) {
        r--;
      } else {
        ok = false;
        break;
      }
    }
    print(ok && kept >= k - 1 ? 'YES' : 'NO');
  }
}

solve();
printAll();
