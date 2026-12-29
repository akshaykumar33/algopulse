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
    let runs = 1;
    let has01 = false;
    for (let i = 1; i < s.length; i++) {
      if (s[i] !== s[i - 1]) {
        runs++;
        if (s[i - 1] === '0' && s[i] === '1') has01 = true;
      }
    }
    print(has01 ? runs - 1 : runs);
  }
}

solve();
printAll();
