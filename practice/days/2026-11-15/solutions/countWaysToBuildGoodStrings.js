var countGoodStrings = function(low, high, zero, one) {
  const MOD = 1000000007;
  const dp = new Int32Array(high + 1);
  dp[0] = 1;
  let ans = 0;
  for (let i = 1; i <= high; i++) {
    let v = 0;
    if (i >= zero) v += dp[i - zero];
    if (i >= one) v += dp[i - one];
    dp[i] = v % MOD;
    if (i >= low) ans = (ans + dp[i]) % MOD;
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 4) {
      console.log(JSON.stringify(countGoodStrings(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]), JSON.parse(lines[i + 3]))));
    }
  }
}

module.exports = countGoodStrings;
