var mostPoints = function(questions) {
  const n = questions.length;
  const dp = new Float64Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const pts = questions[i][0];
    const skip = i + questions[i][1] + 1;
    const take = pts + (skip < n ? dp[skip] : 0);
    dp[i] = take > dp[i + 1] ? take : dp[i + 1];
  }
  return dp[0];
};
