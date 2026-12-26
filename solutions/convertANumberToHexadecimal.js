var toHex = function(num) {
  if (num === 0) return '0';
  const digits = '0123456789abcdef';
  let n = num >>> 0;
  let res = '';
  while (n > 0) {
    res = digits[n & 15] + res;
    n >>>= 4;
  }
  return res;
};

if (require.main === module) {
  const testCases = [
    { input: [26], expected: '1a' },
    { input: [-1], expected: 'ffffffff' },
    { input: [0], expected: '0' },
    { input: [-2147483648], expected: '80000000' }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = toHex(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + JSON.stringify(tc.expected) + ', got ' + JSON.stringify(actual));
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = toHex;
