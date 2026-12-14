const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const d = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const l = parseInt(tokens[ptr++], 10);
  for (let k = 1; k <= n; k++) {
    const r = (k - 1) * m + l;
    const x = (Math.floor(r / d) + 1) * d;
    if (k === n || x < k * m) {
      console.log(x);
      return;
    }
  }
}

solve();
