var mergeStones = function(stones, k) {
  const n = stones.length;
  if ((n - 1) % (k - 1) !== 0) return -1;

  const pref = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + stones[i];
  }

  const dp = Array.from({ length: n }, () => new Int32Array(n));
  const step = k - 1;

  for (let len = k; len <= n; len++) {
    for (let i = 0; i + len <= n; i++) {
      const j = i + len - 1;
      let best = 1e9;
      for (let m = i; m < j; m += step) {
        const val = dp[i][m] + dp[m + 1][j];
        if (val < best) best = val;
      }
      if ((j - i) % step === 0) {
        best += pref[j + 1] - pref[i];
      }
      dp[i][j] = best;
    }
  }

  return dp[0][n - 1];
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      console.log(JSON.stringify(mergeStones(parsed[0], parsed[1])));
    }
  } catch (e) {}
}

module.exports = mergeStones;
