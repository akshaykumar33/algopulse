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
    const last1 = new Map();
    const last2 = new Map();
    let l = 0;
    let ans = 0;
    for (let j = 0; j < n; j++) {
      const v = a[j];
      const p1 = last1.get(v);
      const p2 = last2.get(v);
      if (p1 !== undefined && p1 >= l - 1) ans++;
      if (p2 !== undefined && p2 >= l - 1) ans++;
      if (p1 !== undefined) {
        last2.set(v, p1);
        if (p1 + 1 > l) l = p1 + 1;
      }
      last1.set(v, j);
    }
    print(ans);
  }
}

solve();
printAll();
