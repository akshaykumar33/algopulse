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
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let ansL = -1;
    let ansR = -1;
    for (let i = 0; i + 1 < n; i++) {
      if (a[i] === a[i + 1]) {
        ansL = i + 1;
        ansR = i + 2;
        break;
      }
    }
    if (ansL === -1) {
      for (let i = 1; i + 1 < n; i++) {
        if (a[i - 1] < a[i] && a[i] > a[i + 1]) {
          ansL = i;
          ansR = i + 2;
          break;
        }
      }
    }
    if (ansL === -1) {
      const seen = new Int32Array(n + 1);
      for (let i = 0; i < n; i++) {
        const v = a[i];
        if (seen[v] !== 0) {
          ansL = seen[v];
          ansR = i + 1;
          break;
        }
        seen[v] = i + 1;
      }
    }
    if (ansL === -1) {
      output.push('-1');
    } else {
      output.push(ansL + ' ' + ansR);
    }
  }
}

solve();
console.log(output.join('\n'));
