var largestSumAfterKNegations = function(nums, k) {
  nums.sort((a, b) => a - b);
  let i = 0;
  while (i < nums.length && nums[i] < 0 && k > 0) {
    nums[i] = -nums[i];
    i++;
    k--;
  }
  let sum = 0;
  let mn = Infinity;
  for (let j = 0; j < nums.length; j++) {
    sum += nums[j];
    if (nums[j] < mn) mn = nums[j];
  }
  if (k % 2 === 1) sum -= 2 * mn;
  return sum;
};

if (require.main === module) {
  const tests = [
    { input: [[4, 2, 3], 1], expected: 5 },
    { input: [[3, -1, 0, 2], 3], expected: 6 },
    { input: [[2, -3, -1, 5, -4], 2], expected: 13 },
    { input: [[-2, 9, 9, 8, 4], 5], expected: 32 },
    { input: [[-4, -2, -3], 4], expected: 5 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = largestSumAfterKNegations(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`maximizeSumOfArrayAfterKNegations: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = largestSumAfterKNegations;
