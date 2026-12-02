const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readBigInt = () => BigInt(tokens[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const n = readBigInt();
  if (n <= 2n) {
    print(-1);
    return;
  }
  const n2 = n * n;
  if (n % 2n === 1n) {
    print(`${(n2 - 1n) / 2n} ${(n2 + 1n) / 2n}`);
  } else {
    const q = n2 / 4n;
    print(`${q - 1n} ${q + 1n}`);
  }
}

solve();
printAll();
