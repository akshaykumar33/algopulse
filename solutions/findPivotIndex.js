var pivotIndex = function(nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) total += nums[i];
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === total - left - nums[i]) return i;
    left += nums[i];
  }
  return -1;
};

if (require.main === module) {
  const tests = [
    { input: [[1, 7, 3, 6, 5, 6]], expected: 3 },
    { input: [[1, 2, 3]], expected: -1 },
    { input: [[2, 1, -1]], expected: 0 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = pivotIndex(...tests[i].input);
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`findPivotIndex: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = pivotIndex;
