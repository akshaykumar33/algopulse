const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readToken = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
};

const readInt = () => parseInt(readToken(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const k = readToken();
    const n = readInt();
    const seen = new Set();
    for (let i = 0; i < k.length; i++) seen.add(k[i]);
    const d = seen.size;
    if (n === 1) {
      if (d === 1) print(1);
      else if (d === 2) print(7);
      else print(24);
    } else {
      print(d * d * d);
    }
  }
}

solve();
printAll();
