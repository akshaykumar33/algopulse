var maxIncreasingCells = function(mat) {
  const m = mat.length, n = mat[0].length;
  const byVal = new Map();
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const v = mat[i][j];
      let arr = byVal.get(v);
      if (!arr) { arr = []; byVal.set(v, arr); }
      arr.push([i, j]);
    }
  }
  const vals = Array.from(byVal.keys()).sort((a, b) => a - b);
  const rowMax = new Int32Array(m);
  const colMax = new Int32Array(n);
  let ans = 0;
  for (let vi = 0; vi < vals.length; vi++) {
    const cells = byVal.get(vals[vi]);
    const dp = new Int32Array(cells.length);
    for (let i = 0; i < cells.length; i++) {
      const [r, c] = cells[i];
      const best = rowMax[r] > colMax[c] ? rowMax[r] : colMax[c];
      dp[i] = best + 1;
      if (dp[i] > ans) ans = dp[i];
    }
    for (let i = 0; i < cells.length; i++) {
      const [r, c] = cells[i];
      if (dp[i] > rowMax[r]) rowMax[r] = dp[i];
      if (dp[i] > colMax[c]) colMax[c] = dp[i];
    }
  }
  return ans;
};
