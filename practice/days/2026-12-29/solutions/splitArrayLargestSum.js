var splitArray = function(nums, k) {
  let lo = 0;
  let hi = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > lo) lo = nums[i];
    hi += nums[i];
  }
  const can = (cap) => {
    let parts = 1;
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
      if (sum + nums[i] > cap) {
        parts++;
        sum = nums[i];
        if (parts > k) return false;
      } else {
        sum += nums[i];
      }
    }
    return true;
  };
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (can(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

if (require.main === module) {
  const tests = [
    { input: [[7, 2, 5, 10, 8], 2], expected: 18 },
    { input: [[1, 2, 3, 4, 5], 2], expected: 9 },
    { input: [[1, 4, 4], 3], expected: 4 },
    { input: [[0, 0, 0], 2], expected: 0 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = splitArray(...tests[i].input);
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`splitArrayLargestSum: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = splitArray;
