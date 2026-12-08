var checkValidGrid = function(grid) {
  if (grid[0][0] !== 0) return false;
  const n = grid.length;
  const rPos = new Int32Array(n * n);
  const cPos = new Int32Array(n * n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      rPos[grid[i][j]] = i;
      cPos[grid[i][j]] = j;
    }
  }
  for (let i = 1; i < n * n; i++) {
    const dr = Math.abs(rPos[i] - rPos[i - 1]);
    const dc = Math.abs(cPos[i] - cPos[i - 1]);
    if (dr * dc !== 2) return false;
  }
  return true;
};
