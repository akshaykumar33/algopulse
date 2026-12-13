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
    const present = new Uint8Array(n + 2);
    let dist = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (!present[v]) {
        present[v] = 1;
        dist++;
      }
    }
    const res = new Int32Array(n);
    let maxCol = 0;
    for (let l = n; l >= 1; l--) {
      if (l + 2 <= n && present[l] && present[l + 2]) {
        const col = 1 + (l + 3 <= n && present[l + 1] && present[l + 3] ? 1 : 0);
        if (col > maxCol) maxCol = col;
      }
      res[l - 1] = dist - maxCol;
    }
    output.push(res.join(' '));
  }
}

solve();
console.log(output.join('\n'));
