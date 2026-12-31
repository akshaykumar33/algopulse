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
    const s = readLine().trim();
    const n = s.length;
    let mx = 0;
    let cur = 0;
    const total = n * 2;
    for (let i = 0; i < total; i++) {
      if (s.charCodeAt(i % n) === 49) {
        cur++;
        if (cur > mx) mx = cur;
      } else {
        cur = 0;
      }
    }
    if (mx >= n) {
      print(n * n);
    } else if (mx === 0) {
      print(0);
    } else {
      const a = (mx + 1) >> 1;
      const b = mx + 1 - a;
      print(a * b);
    }
  }
}

solve();
printAll();
