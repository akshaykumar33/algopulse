var maxScore = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let ans = -Infinity;
  for (let r = 1; r + 1 < m; r++) {
    for (let c = 1; c + 1 < n; c++) {
      if (grid[r][c] > ans) ans = grid[r][c];
    }
  }
  for (let r = 0; r < m; r++) {
    let bestPrev = grid[r][0];
    for (let c = 1; c < n; c++) {
      const s2 = bestPrev + grid[r][c];
      if (s2 > ans) ans = s2;
      bestPrev = grid[r][c] > bestPrev + grid[r][c] ? grid[r][c] : bestPrev + grid[r][c];
    }
  }
  for (let c = 0; c < n; c++) {
    let bestPrev = grid[0][c];
    for (let r = 1; r < m; r++) {
      const s2 = bestPrev + grid[r][c];
      if (s2 > ans) ans = s2;
      bestPrev = grid[r][c] > bestPrev + grid[r][c] ? grid[r][c] : bestPrev + grid[r][c];
    }
  }
  return ans;
};
