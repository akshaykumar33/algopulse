const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  const a = tokens[0];
  const b = tokens[1];

  let c1 = 0;
  for (let i = 0; i < a.length; i++) {
    if (a.charCodeAt(i) === 49) c1++;
  }
  let c2 = 0;
  for (let i = 0; i < b.length; i++) {
    if (b.charCodeAt(i) === 49) c2++;
  }

  const cap = c1 + (c1 & 1);
  console.log(c2 <= cap ? 'YES' : 'NO');
}

solve();
