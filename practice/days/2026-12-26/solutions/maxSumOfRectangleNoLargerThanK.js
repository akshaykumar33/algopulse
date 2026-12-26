var maxSumSubmatrix = function(matrix, k) {
  let m = matrix.length;
  let n = matrix[0].length;
  let grid = matrix;
  if (m > n) {
    grid = Array.from({ length: n }, (_, c) => {
      const row = new Int32Array(m);
      for (let r = 0; r < m; r++) row[r] = matrix[r][c];
      return row;
    });
    const tmp = m;
    m = n;
    n = tmp;
  }

  let ans = -Infinity;
  const colSum = new Int32Array(n);

  function lowerBound(arr, target) {
    let lo = 0;
    let hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  for (let r1 = 0; r1 < m; r1++) {
    colSum.fill(0);
    for (let r2 = r1; r2 < m; r2++) {
      const row = grid[r2];
      let cur = 0;
      let maxKadane = -Infinity;
      for (let c = 0; c < n; c++) {
        colSum[c] += row[c];
        cur = cur > 0 ? cur + colSum[c] : colSum[c];
        if (cur > maxKadane) maxKadane = cur;
      }
      if (maxKadane <= k) {
        if (maxKadane > ans) ans = maxKadane;
        if (ans === k) return k;
        continue;
      }
      const sorted = [0];
      let pref = 0;
      for (let c = 0; c < n; c++) {
        pref += colSum[c];
        const idx = lowerBound(sorted, pref - k);
        if (idx < sorted.length) {
          const cand = pref - sorted[idx];
          if (cand > ans) {
            ans = cand;
            if (ans === k) return k;
          }
        }
        const pos = lowerBound(sorted, pref);
        sorted.splice(pos, 0, pref);
      }
    }
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [[[1, 0, 1], [0, -2, 3]], 2], expected: 2 },
    { input: [[[2, 2, -1]], 3], expected: 3 },
    { input: [[[2, 2, -1]], 0], expected: -1 },
    { input: [[[5, -4, -3, 4], [-3, -4, 4, 5], [5, 1, 5, -4]], 8], expected: 8 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = maxSumSubmatrix(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + JSON.stringify(tc.expected) + ', got ' + JSON.stringify(actual));
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = maxSumSubmatrix;
