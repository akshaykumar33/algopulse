var numSubmatrixSumTarget = function(matrix, target) {
  const m = matrix.length;
  const n = matrix[0].length;
  let ans = 0;
  const colSum = new Int32Array(n);
  const cnt = new Map();

  for (let r1 = 0; r1 < m; r1++) {
    colSum.fill(0);
    for (let r2 = r1; r2 < m; r2++) {
      const row = matrix[r2];
      cnt.clear();
      cnt.set(0, 1);
      let pref = 0;
      for (let c = 0; c < n; c++) {
        colSum[c] += row[c];
        pref += colSum[c];
        const prev = cnt.get(pref - target);
        if (prev !== undefined) ans += prev;
        cnt.set(pref, (cnt.get(pref) || 0) + 1);
      }
    }
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [[[0, 1, 0], [1, 1, 1], [0, 1, 0]], 0], expected: 4 },
    { input: [[[1, -1], [-1, 1]], 0], expected: 5 },
    { input: [[[904]], 0], expected: 0 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = numSubmatrixSumTarget(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = numSubmatrixSumTarget;
