var isBoomerang = function(points) {
  const x1 = points[0][0], y1 = points[0][1];
  const x2 = points[1][0], y2 = points[1][1];
  const x3 = points[2][0], y3 = points[2][1];
  return (x2 - x1) * (y3 - y1) !== (y2 - y1) * (x3 - x1);
};

if (require.main === module) {
  const testCases = [
    { input: [[[1, 1], [2, 3], [3, 2]]], expected: true },
    { input: [[[1, 1], [2, 2], [3, 3]]], expected: false },
    { input: [[[0, 0], [0, 0], [1, 1]]], expected: false }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = isBoomerang(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = isBoomerang;
