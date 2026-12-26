var constructRectangle = function(area) {
  let w = Math.floor(Math.sqrt(area));
  while (area % w !== 0) {
    w--;
  }
  return [area / w, w];
};

if (require.main === module) {
  const testCases = [
    { input: [4], expected: [2, 2] },
    { input: [37], expected: [37, 1] },
    { input: [122122], expected: [427, 286] }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = constructRectangle(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + JSON.stringify(tc.expected) + ', got ' + JSON.stringify(actual));
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = constructRectangle;
