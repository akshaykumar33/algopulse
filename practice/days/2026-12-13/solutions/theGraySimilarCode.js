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
  const n = readInt();
  if (n >= 130) {
    output.push('Yes');
    return;
  }
  const a = new Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = BigInt(tokens[ptr++]);
  }
  const seen = new Set();
  for (let j = 1; j < n - 2; j++) {
    seen.add(a[j - 1]);
    for (let k = j + 1; k < n - 1; k++) {
      for (let l = k + 1; l < n; l++) {
        if (seen.has(a[j] ^ a[k] ^ a[l])) {
          output.push('Yes');
          return;
        }
      }
    }
  }
  output.push('No');
}

solve();
console.log(output.join('\n'));
