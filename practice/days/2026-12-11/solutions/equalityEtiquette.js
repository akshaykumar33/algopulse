const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const a = nextInt();
    const b = nextInt();
    const d = a >= b ? a - b : b - a;
    let k = Math.floor(Math.sqrt(2 * d));
    while (k * (k + 1) / 2 < d) k++;
    while ((k * (k + 1) / 2 - d) % 2 !== 0) k++;
    print(k);
  }
}

solve();
printAll();
