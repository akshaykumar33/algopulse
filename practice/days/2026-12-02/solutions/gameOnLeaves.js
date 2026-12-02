const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const x = readInt();
    let deg = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = readInt();
      const v = readInt();
      if (u === x || v === x) deg++;
    }
    if (deg <= 1 || n % 2 === 0) {
      print('Ayush');
    } else {
      print('Ashish');
    }
  }
}

solve();
printAll();
