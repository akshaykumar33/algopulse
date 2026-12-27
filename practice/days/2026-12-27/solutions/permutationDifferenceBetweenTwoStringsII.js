var findPermutationDifference = function(s, t) {
  const n = s.length;
  const posS = Array.from({ length: 26 }, () => []);
  const posT = Array.from({ length: 26 }, () => []);
  for (let i = 0; i < n; i++) {
    posS[s.charCodeAt(i) - 97].push(i);
    posT[t.charCodeAt(i) - 97].push(i);
  }
  let ans = 0;
  for (let c = 0; c < 26; c++) {
    const a = posS[c];
    const b = posT[c];
    for (let i = 0; i < a.length; i++) {
      ans += Math.abs(a[i] - b[i]);
    }
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: ['abc', 'bac'], expected: 2 },
    { input: ['aab', 'aba'], expected: 2 },
    { input: ['abba', 'baab'], expected: 4 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = findPermutationDifference(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = findPermutationDifference;
