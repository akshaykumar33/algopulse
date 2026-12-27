var imageSmoother = function(img) {
  const m = img.length;
  const n = img[0].length;
  const res = Array.from({ length: m }, () => new Array(n));
  for (let r = 0; r < m; r++) {
    const r0 = r > 0 ? r - 1 : 0;
    const r1 = r + 1 < m ? r + 1 : m - 1;
    for (let c = 0; c < n; c++) {
      const c0 = c > 0 ? c - 1 : 0;
      const c1 = c + 1 < n ? c + 1 : n - 1;
      let sum = 0;
      let cnt = 0;
      for (let i = r0; i <= r1; i++) {
        for (let j = c0; j <= c1; j++) {
          sum += img[i][j];
          cnt++;
        }
      }
      res[r][c] = Math.floor(sum / cnt);
    }
  }
  return res;
};

if (require.main === module) {
  const testCases = [
    { input: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]], expected: [[0, 0, 0], [0, 0, 0], [0, 0, 0]] },
    { input: [[[100, 200, 100], [200, 50, 200], [100, 200, 100]]], expected: [[137, 141, 137], [141, 138, 141], [137, 141, 137]] }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = imageSmoother(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = imageSmoother;
