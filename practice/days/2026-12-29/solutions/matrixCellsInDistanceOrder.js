var allCellsDistOrder = function(rows, cols, rCenter, cCenter) {
  const maxD = Math.max(rCenter, rows - 1 - rCenter) + Math.max(cCenter, cols - 1 - cCenter);
  const buckets = new Array(maxD + 1);
  for (let d = 0; d <= maxD; d++) buckets[d] = [];
  for (let r = 0; r < rows; r++) {
    const dr = Math.abs(r - rCenter);
    for (let c = 0; c < cols; c++) {
      buckets[dr + Math.abs(c - cCenter)].push([r, c]);
    }
  }
  const res = [];
  for (let d = 0; d <= maxD; d++) {
    const b = buckets[d];
    for (let i = 0; i < b.length; i++) res.push(b[i]);
  }
  return res;
};

if (require.main === module) {
  const ok = (rows, cols, rc, cc, got) => {
    if (got.length !== rows * cols) return false;
    const seen = new Set();
    let prev = -1;
    for (const [r, c] of got) {
      if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
      const key = r * cols + c;
      if (seen.has(key)) return false;
      seen.add(key);
      const d = Math.abs(r - rc) + Math.abs(c - cc);
      if (d < prev) return false;
      prev = d;
    }
    return true;
  };
  const tests = [
    [1, 2, 0, 0],
    [2, 2, 0, 1],
    [2, 3, 1, 2]
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = allCellsDistOrder(...tests[i]);
    if (ok(...tests[i], got)) pass++;
    else console.log('FAIL', i + 1, got);
  }
  console.log(`matrixCellsInDistanceOrder: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = allCellsDistOrder;
