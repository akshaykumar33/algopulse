const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    let sum = 0;
    for (let i = 0; i < n; i++) sum += parseInt(tokens[ptr++], 10);
    const k = n >> 1;
    out.push(sum % k === 0 && (sum / k) % 2 === 1 ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
