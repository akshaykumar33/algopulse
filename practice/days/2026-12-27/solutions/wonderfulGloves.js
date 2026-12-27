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
    const l = readIntArray();
    const r = readIntArray();
    let sum = 0;
    const mins = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      if (l[i] >= r[i]) {
        sum += l[i];
        mins[i] = r[i];
      } else {
        sum += r[i];
        mins[i] = l[i];
      }
    }
    mins.sort();
    for (let i = 0; i < k - 1; i++) {
      sum += mins[n - 1 - i];
    }
    print(sum + 1);
  }
}

solve();
printAll();
