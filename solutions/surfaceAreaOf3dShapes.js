var surfaceArea = function(grid) {
  const n = grid.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const h = grid[i][j];
      if (h === 0) continue;
      ans += 4 * h + 2;
      if (i > 0) ans -= 2 * Math.min(h, grid[i - 1][j]);
      if (j > 0) ans -= 2 * Math.min(h, grid[i][j - 1]);
    }
  }
  return ans;
};
