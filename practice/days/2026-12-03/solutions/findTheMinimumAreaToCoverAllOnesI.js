var minimumArea = function(grid) {
  const r = grid.length;
  const c = grid[0].length;
  let minR = r, maxR = -1, minC = c, maxC = -1;
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      if (grid[i][j] === 1) {
        if (i < minR) minR = i;
        if (i > maxR) maxR = i;
        if (j < minC) minC = j;
        if (j > maxC) maxC = j;
      }
    }
  }
  return (maxR - minR + 1) * (maxC - minC + 1);
};
