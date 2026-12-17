'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const a = new Int32Array(n);
  let mn = 2e9, mx = -2e9;
  for (let i = 0; i < n; i++) {
    a[i] = parseInt(tokens[1 + i], 10);
    if (a[i] < mn) mn = a[i];
    if (a[i] > mx) mx = a[i];
  }
  const target2 = mn + mx;
  let best = a[0];
  let bestDiff = Math.abs(2 * a[0] - target2);
  for (let i = 1; i < n; i++) {
    const d = Math.abs(2 * a[i] - target2);
    if (d < bestDiff || (d === bestDiff && a[i] < best)) {
      bestDiff = d;
      best = a[i];
    }
  }
  console.log(best);
}
solve();
