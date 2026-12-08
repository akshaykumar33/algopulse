var minAbsDiff = function(grid, k) {
  const m = grid.length;
  const n = grid[0].length;
  const ans = Array.from({ length: m - k + 1 }, () => new Array(n - k + 1));
  for (let i = 0; i <= m - k; i++) {
    for (let j = 0; j <= n - k; j++) {
      const vals = [];
      for (let r = 0; r < k; r++) {
        for (let c = 0; c < k; c++) vals.push(grid[i + r][j + c]);
      }
      vals.sort((a, b) => a - b);
      let best = Infinity;
      for (let x = 1; x < vals.length; x++) {
        if (vals[x] !== vals[x - 1]) {
          const d = vals[x] - vals[x - 1];
          if (d < best) best = d;
        }
      }
      ans[i][j] = best === Infinity ? 0 : best;
    }
  }
  return ans;
};
