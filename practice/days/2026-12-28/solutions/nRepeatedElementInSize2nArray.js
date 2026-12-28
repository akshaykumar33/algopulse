var repeatedNTimes = function(nums) {
  const seen = new Set();
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (seen.has(x)) return x;
    seen.add(x);
  }
  return -1;
};

if (require.main === module) {
  const tests = [
    { input: [[1, 2, 3, 3]], expected: 3 },
    { input: [[2, 1, 2, 5, 3, 2]], expected: 2 },
    { input: [[5, 1, 5, 2, 5, 3, 5, 4]], expected: 5 },
    { input: [[9, 5, 6, 9]], expected: 9 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = repeatedNTimes(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`nRepeatedElementInSize2nArray: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = repeatedNTimes;
