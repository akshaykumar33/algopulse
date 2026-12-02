var rangeAddQueries = function(n, queries) {
  const diff = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
  for (let i = 0; i < queries.length; i++) {
    const [r1, c1, r2, c2] = queries[i];
    diff[r1][c1]++;
    diff[r1][c2 + 1]--;
    diff[r2 + 1][c1]--;
    diff[r2 + 1][c2 + 1]++;
  }
  const mat = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let val = diff[i][j];
      if (i > 0) val += mat[i - 1][j];
      if (j > 0) val += mat[i][j - 1];
      if (i > 0 && j > 0) val -= mat[i - 1][j - 1];
      mat[i][j] = val;
    }
  }
  return mat;
};
