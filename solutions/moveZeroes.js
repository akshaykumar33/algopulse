var moveZeroes = function(nums) {
  let w = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      if (i !== w) {
        nums[w] = nums[i];
        nums[i] = 0;
      }
      w++;
    }
  }
};

if (require.main === module) {
  const tests = [
    { input: [0, 1, 0, 3, 12], expected: [1, 3, 12, 0, 0] },
    { input: [0], expected: [0] },
    { input: [1, 2, 3], expected: [1, 2, 3] },
    { input: [0, 0, 1], expected: [1, 0, 0] }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const arr = tests[i].input.slice();
    moveZeroes(arr);
    if (JSON.stringify(arr) === JSON.stringify(tests[i].expected)) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, arr);
  }
  console.log(`moveZeroes: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = moveZeroes;
