var firstMissingPositive = function(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const idx = nums[i] - 1;
      const tmp = nums[i];
      nums[i] = nums[idx];
      nums[idx] = tmp;
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
};

if (require.main === module) {
  const tests = [
    { input: [[1, 2, 0]], expected: 3 },
    { input: [[3, 4, -1, 1]], expected: 2 },
    { input: [[7, 8, 9, 11, 12]], expected: 1 },
    { input: [[1]], expected: 2 },
    { input: [[1, 1]], expected: 2 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = firstMissingPositive(tests[i].input[0].slice());
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`firstMissingPositive: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = firstMissingPositive;
