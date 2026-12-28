var projectionArea = function(grid) {
  const n = grid.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let rowMax = 0;
    let colMax = 0;
    for (let j = 0; j < n; j++) {
      const a = grid[i][j];
      const b = grid[j][i];
      if (a > 0) ans++;
      if (a > rowMax) rowMax = a;
      if (b > colMax) colMax = b;
    }
    ans += rowMax + colMax;
  }
  return ans;
};
