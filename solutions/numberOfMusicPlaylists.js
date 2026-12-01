var numMusicPlaylists = function(n, goal, k) {
  const MOD = 1000000007;
  let dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= goal; i++) {
    const ndp = new Array(n + 1).fill(0);
    const lim = i < n ? i : n;
    for (let j = 1; j <= lim; j++) {
      let ways = (dp[j - 1] * (n - j + 1)) % MOD;
      if (j > k) ways = (ways + dp[j] * (j - k)) % MOD;
      ndp[j] = ways;
    }
    dp = ndp;
  }
  return dp[n];
};
var solve = numMusicPlaylists;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = numMusicPlaylists;
