const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const r = parseInt(toks[0], 10);
  const c = parseInt(toks[1], 10);
  if (r === 1 && c === 1) {
    console.log(0);
    return;
  }
  const out = [];
  if (r === 1) {
    const row = [];
    for (let j = 1; j <= c; j++) row.push(j + 1);
    console.log(row.join(' '));
    return;
  }
  if (c === 1) {
    for (let i = 1; i <= r; i++) out.push(i + 1);
    console.log(out.join('\n'));
    return;
  }
  for (let i = 1; i <= r; i++) {
    const row = [];
    for (let j = 1; j <= c; j++) row.push(i * (r + j));
    out.push(row.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
