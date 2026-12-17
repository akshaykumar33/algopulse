'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    let cntR = 0, cntB = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === 'R') cntR++;
      else cntB++;
    }
    const diff = Math.abs(cntR - cntB);
    if (diff === 0) {
      out.push(0);
      continue;
    }
    const maj = cntR > cntB ? 'R' : 'B';
    const dp = new Float64Array(diff + 1).fill(-1e18);
    dp[0] = 0;
    let pref = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === maj) {
        pref++;
        if (pref >= 1 && pref <= diff && dp[pref - 1] > -1e17) {
          const cand = dp[pref - 1] + a[i];
          if (cand > dp[pref]) dp[pref] = cand;
        }
      } else {
        pref--;
      }
    }
    out.push(dp[diff]);
  }
  console.log(out.join('\n'));
}
solve();
