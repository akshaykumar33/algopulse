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
const readBigInt = () => BigInt(readToken());

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function aliceWins(n) {
  let flip = false;
  while (true) {
    if (n === 1n) return !flip;
    if (n === 2n) return flip;
    if ((n & 1n) === 0n) {
      if ((n & 3n) === 0n) return !flip;
      n >>= 1n;
      flip = !flip;
    } else {
      n -= 1n;
      flip = !flip;
    }
  }
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readBigInt();
    print(aliceWins(n) ? 'Alice' : 'Bob');
  }
}

solve();
printAll();
