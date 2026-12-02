const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let x = Math.floor(Math.sqrt(n));
    while (x * x > n) x--;
    while ((x + 1) * (x + 1) <= n) x++;
    const d = x * x === n ? x : x + 1;
    const a = Math.floor(n / d);
    const r = n % d;
    if (r === 0) {
      print('X'.repeat(a) + 'D'.repeat(d));
    } else {
      print('X'.repeat(a) + 'D'.repeat(d - r) + 'X' + 'D'.repeat(r));
    }
  }
}

solve();
printAll();
