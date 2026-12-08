const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const a = parseInt(toks[0], 10);
  const b = parseInt(toks[1], 10);
  const n = parseInt(toks[2], 10);
  let digit = -1;
  for (let d = 0; d <= 9; d++) {
    if ((a * 10 + d) % b === 0) {
      digit = d;
      break;
    }
  }
  if (digit === -1) {
    console.log(-1);
    return;
  }
  console.log(String(a) + String(digit) + '0'.repeat(n - 1));
}

solve();
