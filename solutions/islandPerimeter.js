var islandPerimeter = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let ans = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === 1) {
        ans += 4;
        if (r > 0 && grid[r - 1][c] === 1) ans -= 2;
        if (c > 0 && grid[r][c - 1] === 1) ans -= 2;
      }
    }
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [[[0, 1, 0, 0], [1, 1, 1, 0], [0, 1, 0, 0], [1, 1, 0, 0]]], expected: 16 },
    { input: [[[1]]], expected: 4 },
    { input: [[[1, 0]]], expected: 4 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = islandPerimeter(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + tc.expected + ', got ' + actual);
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = islandPerimeter;
