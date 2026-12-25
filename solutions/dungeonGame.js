var calculateMinimumHP = function(dungeon) {
  const m = dungeon.length;
  const n = dungeon[0].length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[n - 1] = 1;
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      const need = Math.min(dp[j], dp[j + 1]) - dungeon[i][j];
      dp[j] = need <= 0 ? 1 : need;
    }
  }
  return dp[0];
};

module.exports = calculateMinimumHP;
