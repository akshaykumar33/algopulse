var thirdMax = function(nums) {
  let first = -Infinity;
  let second = -Infinity;
  let third = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (v === first || v === second || v === third) continue;
    if (v > first) {
      third = second;
      second = first;
      first = v;
    } else if (v > second) {
      third = second;
      second = v;
    } else if (v > third) {
      third = v;
    }
  }
  return third === -Infinity ? first : third;
};

if (require.main === module) {
  const testCases = [
    { input: [[3, 2, 1]], expected: 1 },
    { input: [[1, 2]], expected: 2 },
    { input: [[2, 2, 3, 1]], expected: 1 },
    { input: [[1, 2, -2147483648]], expected: -2147483648 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = thirdMax(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + tc.expected + ', got ' + actual);
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = thirdMax;
