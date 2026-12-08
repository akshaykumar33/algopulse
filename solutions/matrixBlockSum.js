var matrixBlockSum = function(mat, k) {
  const m = mat.length;
  const n = mat[0].length;
  const pref = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      pref[i][j] = mat[i - 1][j - 1] + pref[i - 1][j] + pref[i][j - 1] - pref[i - 1][j - 1];
    }
  }
  const ans = Array.from({ length: m }, () => new Array(n));
  for (let i = 0; i < m; i++) {
    const r1 = i - k < 0 ? 0 : i - k;
    const r2 = i + k >= m ? m - 1 : i + k;
    for (let j = 0; j < n; j++) {
      const c1 = j - k < 0 ? 0 : j - k;
      const c2 = j + k >= n ? n - 1 : j + k;
      ans[i][j] = pref[r2 + 1][c2 + 1] - pref[r1][c2 + 1] - pref[r2 + 1][c1] + pref[r1][c1];
    }
  }
  return ans;
};
