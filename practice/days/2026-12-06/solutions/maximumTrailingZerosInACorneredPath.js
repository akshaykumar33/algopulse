var maxTrailingZeros = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const f2 = Array.from({ length: m }, () => new Int32Array(n));
  const f5 = Array.from({ length: m }, () => new Int32Array(n));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let x = grid[i][j];
      let c2 = 0, c5 = 0;
      while ((x & 1) === 0) { c2++; x >>= 1; }
      while (x % 5 === 0) { c5++; x = (x / 5) | 0; }
      f2[i][j] = c2;
      f5[i][j] = c5;
    }
  }
  const row2 = Array.from({ length: m }, () => new Int32Array(n + 1));
  const row5 = Array.from({ length: m }, () => new Int32Array(n + 1));
  const col2 = Array.from({ length: m + 1 }, () => new Int32Array(n));
  const col5 = Array.from({ length: m + 1 }, () => new Int32Array(n));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      row2[i][j + 1] = row2[i][j] + f2[i][j];
      row5[i][j + 1] = row5[i][j] + f5[i][j];
      col2[i + 1][j] = col2[i][j] + f2[i][j];
      col5[i + 1][j] = col5[i][j] + f5[i][j];
    }
  }
  let ans = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const l2 = row2[i][j], r2 = row2[i][n] - row2[i][j + 1];
      const l5 = row5[i][j], r5 = row5[i][n] - row5[i][j + 1];
      const u2 = col2[i][j], d2 = col2[m][j] - col2[i + 1][j];
      const u5 = col5[i][j], d5 = col5[m][j] - col5[i + 1][j];
      const c2 = f2[i][j], c5 = f5[i][j];
      const v1 = Math.min(l2 + u2 + c2, l5 + u5 + c5);
      const v2 = Math.min(l2 + d2 + c2, l5 + d5 + c5);
      const v3 = Math.min(r2 + u2 + c2, r5 + u5 + c5);
      const v4 = Math.min(r2 + d2 + c2, r5 + d5 + c5);
      const mx = Math.max(v1, v2, v3, v4);
      if (mx > ans) ans = mx;
    }
  }
  return ans;
};
