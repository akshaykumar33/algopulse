'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const a = new Array(n);
  const b = new Array(n);
  const cnt = new Map();
  for (let i = 0; i < n; i++) {
    a[i] = BigInt(tokens[1 + i]);
    cnt.set(a[i], (cnt.get(a[i]) || 0) + 1);
  }
  for (let i = 0; i < n; i++) b[i] = BigInt(tokens[1 + n + i]);
  const masters = [];
  for (const [k, v] of cnt) {
    if (v >= 2) masters.push(k);
  }
  let ans = 0n;
  for (let i = 0; i < n; i++) {
    let ok = false;
    for (let j = 0; j < masters.length; j++) {
      if ((a[i] & masters[j]) === a[i]) { ok = true; break; }
    }
    if (ok) ans += b[i];
  }
  console.log(ans.toString());
}
solve();
