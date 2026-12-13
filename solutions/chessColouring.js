const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = BigInt(tokens[ptr++]);
    if ((n & 1n) === 0n) {
      output.push('2');
    } else {
      output.push(((n * n + 3n) / 2n).toString());
    }
  }
}

solve();
console.log(output.join('\n'));
