const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  let a = 1;
  let b = 1;
  for (let i = 0; i < n; i++) {
    const op = tokens[ptr++];
    if (op === 'UL' || op === 'DR') a++;
    else if (op === 'UR' || op === 'DL') b++;
    else {
      a++;
      b++;
    }
  }
  console.log(a * b);
}

solve();
