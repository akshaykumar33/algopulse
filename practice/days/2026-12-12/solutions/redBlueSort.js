const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    let fixed = 0;
    for (let i = 1; i <= n; i++) {
      if (nextInt() === i) fixed++;
    }
    if (fixed === n) print(n);
    else if (fixed >= 1) print(n - 1);
    else if (n === 2) print(0);
    else print(n - 2);
  }
}

solve();
printAll();
