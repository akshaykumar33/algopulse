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
    a.sort((x, y) => x - y);
    let i = 0;
    let j = 1;
    let ok = false;
    while (j < n) {
      const diff = a[j] - a[i];
      if (diff === k) {
        ok = true;
        break;
      } else if (diff < k) {
        j++;
      } else {
        i++;
        if (i === j) j++;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
