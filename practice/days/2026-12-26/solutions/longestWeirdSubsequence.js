const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const T = parseInt(tokens[idx++], 10);
  const out = [];
  const dp = new Int16Array(26 * 26);
  const bestDec = new Int16Array(26);
  const bestInc = new Int16Array(26);

  for (let t = 0; t < T; t++) {
    const s = tokens[idx++];
    const n = s.length;
    dp.fill(0);

    for (let pos = 0; pos < n; pos++) {
      const c = s.charCodeAt(pos) - 97;
      for (let d = 0; d < 26; d++) {
        let mx = 0;
        for (let i = 0; i <= c; i++) {
          const v = dp[i * 26 + d];
          if (v > mx) mx = v;
        }
        bestDec[d] = mx + 1;
      }
      for (let i = 0; i < 26; i++) {
        let mx = 0;
        const base = i * 26;
        for (let d = c; d < 26; d++) {
          const v = dp[base + d];
          if (v > mx) mx = v;
        }
        bestInc[i] = mx + 1;
      }
      const cBase = c * 26;
      for (let d = 0; d < 26; d++) {
        if (bestDec[d] > dp[cBase + d]) dp[cBase + d] = bestDec[d];
      }
      for (let i = 0; i < 26; i++) {
        if (bestInc[i] > dp[i * 26 + c]) dp[i * 26 + c] = bestInc[i];
      }
    }

    let ans = 0;
    for (let i = 0; i < 676; i++) {
      if (dp[i] > ans) ans = dp[i];
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
