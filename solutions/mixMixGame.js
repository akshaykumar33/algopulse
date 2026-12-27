const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const z1 = readInt();
    const z2 = readInt();
    const moves = new Set();
    for (let i = 0; i < n; i++) {
      const a = readInt();
      moves.add(a);
      moves.add(-a);
    }
    if (moves.has(z1) || moves.has(z2)) {
      print(1);
      continue;
    }
    let secondWins = true;
    for (const x of moves) {
      if (!moves.has(z1 - x) && !moves.has(z2 - x)) {
        secondWins = false;
        break;
      }
    }
    print(secondWins ? 2 : 0);
  }
}

solve();
printAll();
