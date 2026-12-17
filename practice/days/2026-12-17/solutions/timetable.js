'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);
  let dp = new Int32Array(k + 1).fill(1e9);
  dp[0] = 0;
  for (let d = 0; d < n; d++) {
    const s = tokens[ptr++];
    const ones = [];
    for (let j = 0; j < m; j++) if (s[j] === '1') ones.push(j);
    const c = ones.length;
    const best = new Int32Array(k + 1).fill(1e9);
    for (let skip = 0; skip <= k && skip <= c; skip++) {
      if (skip === c) { best[skip] = 0; continue; }
      const keep = c - skip;
      let mn = 1e9;
      for (let i = 0; i + keep - 1 < c; i++) {
        const span = ones[i + keep - 1] - ones[i] + 1;
        if (span < mn) mn = span;
      }
      best[skip] = mn;
    }
    const ndp = new Int32Array(k + 1).fill(1e9);
    for (let used = 0; used <= k; used++) {
      if (dp[used] >= 1e9) continue;
      for (let add = 0; used + add <= k && add <= c; add++) {
        const cand = dp[used] + best[add];
        if (cand < ndp[used + add]) ndp[used + add] = cand;
      }
    }
    dp = ndp;
  }
  let ans = 1e9;
  for (let i = 0; i <= k; i++) if (dp[i] < ans) ans = dp[i];
  console.log(ans);
}
solve();
