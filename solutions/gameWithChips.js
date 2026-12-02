const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const n = readInt();
  const m = readInt();
  const k = readInt();
  for (let i = 0; i < 4 * k; i++) ptr++;

  const moves = [];
  for (let i = 0; i < n - 1; i++) moves.push('U');
  for (let i = 0; i < m - 1; i++) moves.push('L');
  for (let r = 0; r < n; r++) {
    const dir = r % 2 === 0 ? 'R' : 'L';
    for (let c = 0; c < m - 1; c++) moves.push(dir);
    if (r + 1 < n) moves.push('D');
  }
  print(moves.length);
  print(moves.join(''));
}

solve();
printAll();
