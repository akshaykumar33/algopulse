var search = function(nums, target) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
};

if (require.main === module) {
  const tests = [
    { input: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
    { input: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
    { input: [[5], 5], expected: 0 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = search(...tests[i].input);
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`binarySearch3: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = search;
