const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);
const readBigInt = () => BigInt(input[ptr++]);

function solve() {
  const n = readInt();
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    let x = readBigInt();
    const r = readBigInt();
    while ((x | (x + 1n)) <= r) {
      x |= x + 1n;
    }
    out[i] = x.toString();
  }
  console.log(out.join('\n'));
}

solve();
