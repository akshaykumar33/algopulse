const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const n = s.length;
  console.log('3\nL 2\nR 2\nR ' + (2 * n - 1));
}

solve();
