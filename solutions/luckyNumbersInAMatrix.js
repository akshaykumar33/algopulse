var luckyNumbers = function(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const rowMin = new Int32Array(m);
  const colMax = new Int32Array(n);
  rowMin.fill(1e9);
  colMax.fill(-1e9);

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const v = matrix[i][j];
      if (v < rowMin[i]) rowMin[i] = v;
      if (v > colMax[j]) colMax[j] = v;
    }
  }

  const res = [];
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const v = matrix[i][j];
      if (v === rowMin[i] && v === colMax[j]) {
        res.push(v);
      }
    }
  }
  return res;
};
