var addStrings = function(num1, num2) {
  let i = num1.length - 1;
  let j = num2.length - 1;
  let carry = 0;
  const res = [];
  while (i >= 0 || j >= 0 || carry > 0) {
    const d1 = i >= 0 ? num1.charCodeAt(i) - 48 : 0;
    const d2 = j >= 0 ? num2.charCodeAt(j) - 48 : 0;
    const sum = d1 + d2 + carry;
    res.push(sum % 10);
    carry = Math.floor(sum / 10);
    i--;
    j--;
  }
  res.reverse();
  return res.join('');
};

if (require.main === module) {
  const testCases = [
    { input: ['11', '123'], expected: '134' },
    { input: ['456', '77'], expected: '533' },
    { input: ['0', '0'], expected: '0' },
    { input: ['999', '1'], expected: '1000' }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = addStrings(...tc.input);
    const ok = actual === tc.expected;
    if (ok) passed++;
    console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #' + (idx + 1) + ': expected ' + JSON.stringify(tc.expected) + ', got ' + JSON.stringify(actual));
  });
  console.log('Results: ' + passed + '/' + testCases.length);
  if (passed !== testCases.length) process.exit(1);
}

module.exports = addStrings;
