var arrayPairSum = function(nums) {
  const arr = nums.slice().sort((a, b) => a - b);
  let sum = 0;
  for (let i = 0; i < arr.length; i += 2) {
    sum += arr[i];
  }
  return sum;
};

if (require.main === module) {
  const tests = [
    { input: [[1, 4, 3, 2]], expected: 4 },
    { input: [[6, 2, 6, 5, 1, 2]], expected: 9 }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = arrayPairSum(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = arrayPairSum;
