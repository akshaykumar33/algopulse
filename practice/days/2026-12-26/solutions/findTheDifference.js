var findTheDifference = function(s, t) {
  let code = 0;
  for (let i = 0; i < s.length; i++) code ^= s.charCodeAt(i);
  for (let i = 0; i < t.length; i++) code ^= t.charCodeAt(i);
  return String.fromCharCode(code);
};

if (require.main === module) {
  const testCases = [
    { input: ['abcd', 'abcde'], expected: 'e' },
    { input: ['', 'y'], expected: 'y' },
    { input: ['a', 'aa'], expected: 'a' }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = findTheDifference(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + JSON.stringify(tc.expected) + ', got ' + JSON.stringify(actual));
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = findTheDifference;
