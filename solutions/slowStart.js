const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const x = parseInt(tokens[ptr++], 10);
    const h = parseInt(tokens[ptr++], 10);
    const half = x >> 1;
    const firstFive = 5 * half;
    if (h <= firstFive) {
      out.push(Math.floor((h + half - 1) / half));
    } else {
      out.push(5 + Math.floor((h - firstFive + x - 1) / x));
    }
  }
  console.log(out.join('\n'));
}

solve();
