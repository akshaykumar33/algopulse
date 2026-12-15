const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const x = parseInt(tokens[ptr++], 10);
    const cycle = k * n + m;
    const rem = (x - 1) % cycle;
    out.push(rem >= (k - 1) * n ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
