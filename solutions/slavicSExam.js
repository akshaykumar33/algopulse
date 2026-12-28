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
    const s = readLine().trim().split('');
    const target = readLine().trim();
    let j = 0;
    const m = target.length;
    for (let i = 0; i < s.length; i++) {
      if (j < m && (s[i] === target[j] || s[i] === '?')) {
        s[i] = target[j];
        j++;
      } else if (s[i] === '?') {
        s[i] = 'a';
      }
    }
    if (j === m) {
      print('YES');
      print(s.join(''));
    } else {
      print('NO');
    }
  }
}

solve();
printAll();
