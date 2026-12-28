var largestPerimeter = function(nums) {
  nums.sort((a, b) => a - b);
  for (let i = nums.length - 1; i >= 2; i--) {
    if (nums[i - 2] + nums[i - 1] > nums[i]) {
      return nums[i - 2] + nums[i - 1] + nums[i];
    }
  }
  return 0;
};

if (require.main === module) {
  const tests = [
    { input: [[2, 1, 2]], expected: 5 },
    { input: [[1, 2, 1, 10]], expected: 0 },
    { input: [[3, 2, 3, 4]], expected: 10 },
    { input: [[1, 1, 1]], expected: 3 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = largestPerimeter(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`largestPerimeterTriangle: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = largestPerimeter;
