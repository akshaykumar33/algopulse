const fs = require('fs');
const s = fs.readFileSync(0, 'utf-8').trim();
const MOD = 1000000007;

function solve() {
  const n = s.length;
  let pref = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const d = 90 - s.charCodeAt(i);
    if (d !== 0) {
      ans = (ans + d + d * pref) % MOD;
    }
    pref = (pref * 26 + d) % MOD;
  }
  console.log(ans);
}

solve();
