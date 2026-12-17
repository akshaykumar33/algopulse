'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const ones = [], zeros = [];
  for (let i = 0; i < n; i++) {
    if (tokens[1 + i] === '1') ones.push(i);
    else zeros.push(i);
  }
  const k = ones.length;
  const m = zeros.length;
  let dp = new Int32Array(m + 1);
  for (let i = 0; i < k; i++) {
    const ndp = new Int32Array(m + 1).fill(1e9);
    for (let j = i + 1; j <= m; j++) {
      const c1 = ndp[j - 1];
      const c2 = dp[j - 1] + Math.abs(ones[i] - zeros[j - 1]);
      ndp[j] = c1 < c2 ? c1 : c2;
    }
    dp = ndp;
  }
  console.log(dp[m]);
}
solve();
