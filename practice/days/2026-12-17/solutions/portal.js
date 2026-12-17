'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const W = m + 1;
    const pref = new Int32Array((n + 1) * W);
    for (let i = 1; i <= n; i++) {
      const s = tokens[ptr++];
      const row = i * W;
      const prev = (i - 1) * W;
      for (let j = 1; j <= m; j++) {
        pref[row + j] = pref[prev + j] + pref[row + j - 1] - pref[prev + j - 1] + (s.charCodeAt(j - 1) - 48);
      }
    }
    let ans = 1e9;
    const midH = new Int32Array(W);
    for (let r1 = 1; r1 <= n; r1++) {
      const r1a = (r1 - 1) * W;
      const r1b = r1 * W;
      for (let r2 = r1 + 4; r2 <= n; r2++) {
        const r2a = (r2 - 1) * W;
        const r2b = r2 * W;
        const h = r2 - r1 - 1;
        let minPref = 1e9;
        for (let c = 4; c <= m; c++) {
          const prevC = c - 3;
          const midPrev = pref[r2a + prevC] - pref[r1b + prevC];
          const midPrev1 = pref[r2a + prevC - 1] - pref[r1b + prevC - 1];
          const leftWall = h - (midPrev - midPrev1);
          const topPrev = prevC - (pref[r1b + prevC] - pref[r1a + prevC]);
          const botPrev = prevC - (pref[r2b + prevC] - pref[r2a + prevC]);
          const val = leftWall - (midPrev + topPrev + botPrev);
          if (val < minPref) minPref = val;
          const cm1 = c - 1;
          const midC = pref[r2a + c] - pref[r1b + c];
          const midCm1 = pref[r2a + cm1] - pref[r1b + cm1];
          const rightWall = h - (midC - midCm1);
          const topCm1 = cm1 - (pref[r1b + cm1] - pref[r1a + cm1]);
          const botCm1 = cm1 - (pref[r2b + cm1] - pref[r2a + cm1]);
          const cand = rightWall + midCm1 + topCm1 + botCm1 + minPref;
          if (cand < ans) ans = cand;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();
