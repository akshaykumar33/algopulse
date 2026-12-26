const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr();

    let bobWins = true;
    let ones = 0;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 49) ones ^= 1;
      else if (ones === 1) {
        bobWins = false;
        break;
      }
    }
    if (bobWins) {
      let zeros = 0;
      for (let i = n - 1; i >= 0; i--) {
        if (s.charCodeAt(i) === 48) zeros ^= 1;
        else if (zeros === 1) {
          bobWins = false;
          break;
        }
      }
    }
    print(bobWins ? 'Bob' : 'Alice');
  }
}

solve();
printAll();
