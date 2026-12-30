const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const s = readStr();
    if (k % 2 === 0) {
      const arr = s.split('').sort();
      print(arr.join(''));
    } else {
      const even = [];
      const odd = [];
      for (let i = 0; i < n; i++) {
        if (i % 2 === 0) even.push(s[i]);
        else odd.push(s[i]);
      }
      even.sort();
      odd.sort();
      const res = new Array(n);
      for (let i = 0; i < n; i++) {
        res[i] = i % 2 === 0 ? even[i >> 1] : odd[i >> 1];
      }
      print(res.join(''));
    }
  }
}

solve();
printAll();
