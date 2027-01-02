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
    const b = readIntArray();
    const cnt = new Int32Array(n + 1);
    let i = 0;
    let j = 0;
    while (j < n) {
      if (i < n && a[i] === b[j]) {
        i++;
        j++;
      } else if (j > 0 && b[j] === b[j - 1] && cnt[b[j]] > 0) {
        cnt[b[j]]--;
        j++;
      } else if (i < n) {
        cnt[a[i]]++;
        i++;
      } else {
        break;
      }
    }
    print(j === n ? 'YES' : 'NO');
  }
}

solve();
printAll();
