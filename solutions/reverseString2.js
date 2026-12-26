var reverseString = function(s) {
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    const tmp = s[left];
    s[left] = s[right];
    s[right] = tmp;
    left++;
    right--;
  }
};

if (require.main === module) {
  const testCases = [
    { input: ['h', 'e', 'l', 'l', 'o'], expected: ['o', 'l', 'l', 'e', 'h'] },
    { input: ['H', 'a', 'n', 'n', 'a', 'h'], expected: ['h', 'a', 'n', 'n', 'a', 'H'] },
    { input: ['a'], expected: ['a'] }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const arr = tc.input.slice();
    reverseString(arr);
    const ok = JSON.stringify(arr) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + JSON.stringify(tc.expected) + ', got ' + JSON.stringify(arr));
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = reverseString;
