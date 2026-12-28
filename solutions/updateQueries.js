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
    const [n, m] = readIntArray();
    const s = readLine().trim().split('');
    const ind = readIntArray();
    const c = readLine().trim().split('');
    c.sort();
    ind.sort((x, y) => x - y);
    let ptr = 0;
    for (let i = 0; i < m; i++) {
      if (i > 0 && ind[i] === ind[i - 1]) continue;
      s[ind[i] - 1] = c[ptr++];
    }
    print(s.join(''));
  }
}

solve();
printAll();
