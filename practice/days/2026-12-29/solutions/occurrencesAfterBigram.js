var findOcurrences = function(text, first, second) {
  const words = text.split(' ');
  const ans = [];
  for (let i = 0; i + 2 < words.length; i++) {
    if (words[i] === first && words[i + 1] === second) {
      ans.push(words[i + 2]);
    }
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: ['alice is a good girl she is a good student', 'a', 'good'], expected: ['girl', 'student'] },
    { input: ['we will we will rock you', 'we', 'will'], expected: ['we', 'rock'] }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = findOcurrences(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = findOcurrences;
