var validMountainArray = function(arr) {
  const n = arr.length;
  if (n < 3) return false;
  let i = 0;
  while (i + 1 < n && arr[i] < arr[i + 1]) i++;
  if (i === 0 || i === n - 1) return false;
  while (i + 1 < n && arr[i] > arr[i + 1]) i++;
  return i === n - 1;
};

if (require.main === module) {
  const tests = [
    { input: [[2, 1]], expected: false },
    { input: [[3, 5, 5]], expected: false },
    { input: [[0, 3, 2, 1]], expected: true },
    { input: [[0, 1, 2, 3]], expected: false },
    { input: [[3, 2, 1, 0]], expected: false },
    { input: [[1, 3, 2]], expected: true }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = validMountainArray(...tests[i].input);
    const ok = JSON.stringify(got) === JSON.stringify(tests[i].expected);
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`validMountainArray: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = validMountainArray;
