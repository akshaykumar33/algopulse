var isSubsequence = function(s, t) {
  let i = 0;
  let j = 0;
  while (i < s.length && j < t.length) {
    if (s[i] === t[j]) i++;
    j++;
  }
  return i === s.length;
};

if (require.main === module) {
  const testCases = [
    { input: ['abc', 'ahbgdc'], expected: true },
    { input: ['axc', 'ahbgdc'], expected: false },
    { input: ['', 'ahbgdc'], expected: true },
    { input: ['a', ''], expected: false }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = isSubsequence(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + tc.expected + ', got ' + actual);
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = isSubsequence;
