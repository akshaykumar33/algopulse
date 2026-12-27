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
    let prev = 48;
    let trans = 0;
    for (let i = 0; i < n; i++) {
      const cur = s.charCodeAt(i);
      if (cur !== prev) {
        trans++;
        prev = cur;
      }
    }
    if (trans >= 3) trans -= 2;
    else if (trans === 2) trans -= 1;
    print(n + trans);
  }
}

solve();
printAll();
