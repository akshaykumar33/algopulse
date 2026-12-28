var canThreePartsEqualSum = function(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) sum += arr[i];
  if (sum % 3 !== 0) return false;
  const target = sum / 3;
  let cur = 0;
  let parts = 0;
  for (let i = 0; i < arr.length - 1; i++) {
    cur += arr[i];
    if (cur === target) {
      parts++;
      cur = 0;
      if (parts === 2) return true;
    }
  }
  return false;
};

if (require.main === module) {
  const tests = [
    { input: [[0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1]], expected: true },
    { input: [[0, 2, 1, -6, 6, 7, 9, -1, 2, 0, 1]], expected: false },
    { input: [[3, 3, 6, 5, -2, 2, 5, 1, -9, 4]], expected: true },
    { input: [[0, 0, 0]], expected: true },
    { input: [[1, -1, 1, -1]], expected: false },
    { input: [[10, -10, 10, -10, 10, -10, 10, -10]], expected: true }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = canThreePartsEqualSum(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`partitionArrayIntoThreePartsWithEqualSum: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = canThreePartsEqualSum;
