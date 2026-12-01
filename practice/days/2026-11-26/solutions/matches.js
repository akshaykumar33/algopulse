const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const next = () => input[idx++];
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function wins(a, b) {
  let turn = true;
  while (true) {
    if (a < b) { const t = a; a = b; b = t; }
    if (b === 0n) return !turn;
    if (a % b === 0n || a >= 2n * b) return turn;
    a %= b;
    turn = !turn;
  }
}

function solve() {
  if (!input.length || !input[0]) return;
  const T = parseInt(next(), 10);
  for (let t = 0; t < T; t++) {
    const a = BigInt(next());
    const b = BigInt(next());
    print(wins(a, b) ? 'Ari' : 'Rich');
  }
}

solve();
printAll();
