const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readLine().trim();
    const a1 = s[0] === 'A';
    const an = s[n - 1] === 'A';
    let bobCnt = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === 'B') bobCnt++;
    }
    if (a1 && an) {
      print('Alice');
    } else if (!a1 && !an) {
      print('Bob');
    } else if (a1 && !an) {
      print(bobCnt === 1 ? 'Alice' : 'Bob');
    } else {
      print(s[n - 2] === 'A' ? 'Alice' : 'Bob');
    }
  }
}

solve();
printAll();
