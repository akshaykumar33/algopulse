var duplicateZeros = function(arr) {
  const n = arr.length;
  let zeros = 0;
  let last = n - 1;
  for (let i = 0; i <= last - zeros; i++) {
    if (arr[i] === 0) {
      if (i === last - zeros) {
        arr[last] = 0;
        last--;
        break;
      }
      zeros++;
    }
  }
  for (let i = last - zeros; i >= 0; i--) {
    if (arr[i] === 0) {
      arr[i + zeros] = 0;
      zeros--;
      arr[i + zeros] = 0;
    } else {
      arr[i + zeros] = arr[i];
    }
  }
};

if (require.main === module) {
  const testCases = [
    { input: [1, 0, 2, 3, 0, 4, 5, 0], expected: [1, 0, 0, 2, 3, 0, 0, 4] },
    { input: [1, 2, 3], expected: [1, 2, 3] },
    { input: [0, 0, 0], expected: [0, 0, 0] },
    { input: [1, 0, 2], expected: [1, 0, 0] }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const arr = tc.input.slice();
    duplicateZeros(arr);
    const ok = JSON.stringify(arr) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(arr)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = duplicateZeros;
