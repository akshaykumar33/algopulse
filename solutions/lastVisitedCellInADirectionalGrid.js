var lastVisitedCell = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const vis = new Uint8Array(m * n);
  let r = 0;
  let c = 0;
  vis[0] = 1;
  while (true) {
    const ch = grid[r][c];
    let nr = r;
    let nc = c;
    if (ch === 'L') nc--;
    else if (ch === 'R') nc++;
    else if (ch === 'U') nr--;
    else nr++;
    if (nr < 0 || nr >= m || nc < 0 || nc >= n || vis[nr * n + nc]) {
      return [r, c];
    }
    r = nr;
    c = nc;
    vis[r * n + c] = 1;
  }
};
