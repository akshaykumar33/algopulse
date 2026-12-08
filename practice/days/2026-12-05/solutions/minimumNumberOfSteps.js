const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const MOD = 1000000007;
  let bCnt = 0;
  let ans = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] === 'b') {
      bCnt++;
      if (bCnt >= MOD) bCnt -= MOD;
    } else {
      ans += bCnt;
      if (ans >= MOD) ans -= MOD;
      bCnt *= 2;
      if (bCnt >= MOD) bCnt -= MOD;
    }
  }
  console.log(ans);
}

solve();
