var countPyramids = function(grid) {
  const m = grid.length, n = grid[0].length;
  const countDir = (rev) => {
    let dp = new Int32Array(n);
    let total = 0;
    for (let step = 0; step < m; step++) {
      const r = rev ? step : m - 1 - step;
      const ndp = new Int32Array(n);
      for (let c = 0; c < n; c++) {
        if (grid[r][c] === 0) continue;
        if (c > 0 && c + 1 < n) {
          const mn = Math.min(dp[c - 1], dp[c], dp[c + 1]);
          ndp[c] = mn + 1;
        } else {
          ndp[c] = 1;
        }
        if (ndp[c] > 1) total += ndp[c] - 1;
      }
      dp = ndp;
    }
    return total;
  };
  return countDir(false) + countDir(true);
};
