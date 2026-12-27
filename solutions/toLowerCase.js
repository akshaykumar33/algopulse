var toLowerCase = function(s) {
  let res = '';
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    res += (c >= 65 && c <= 90) ? String.fromCharCode(c + 32) : s[i];
  }
  return res;
};

if (require.main === module) {
  const testCases = [
    { input: ['Hello'], expected: 'hello' },
    { input: ['here'], expected: 'here' },
    { input: ['LOVELY'], expected: 'lovely' }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = toLowerCase(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = toLowerCase;
