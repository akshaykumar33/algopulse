var prefixesDivBy5 = function(nums) {
  const res = new Array(nums.length);
  let rem = 0;
  for (let i = 0; i < nums.length; i++) {
    rem = ((rem << 1) | nums[i]) % 5;
    res[i] = rem === 0;
  }
  return res;
};

if (require.main === module) {
  const tests = [
    { input: [[0, 1, 1]], expected: [true, false, false] },
    { input: [[1, 1, 1]], expected: [false, false, false] },
    { input: [[1, 0, 1, 0]], expected: [false, false, true, true] }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = prefixesDivBy5(...tests[i].input);
    const ok = JSON.stringify(got) === JSON.stringify(tests[i].expected);
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`binaryPrefixDivisibleBy5: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = prefixesDivBy5;
