var minimumTotal = function(triangle) {
  const n = triangle.length;
  const dp = triangle[n - 1].slice();
  for (let r = n - 2; r >= 0; r--) {
    for (let c = 0; c <= r; c++) {
      dp[c] = triangle[r][c] + (dp[c] < dp[c + 1] ? dp[c] : dp[c + 1]);
    }
  }
  return dp[0];
};
