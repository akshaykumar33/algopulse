var isAnagram = function(s, t) {
  if (s.length !== t.length) return false;
  const cnt = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    cnt[s.charCodeAt(i) - 97]++;
    cnt[t.charCodeAt(i) - 97]--;
  }
  for (let i = 0; i < 26; i++) {
    if (cnt[i] !== 0) return false;
  }
  return true;
};

if (require.main === module) {
  const tests = [
    { input: ['anagram', 'nagaram'], expected: true },
    { input: ['rat', 'car'], expected: false },
    { input: ['a', 'a'], expected: true },
    { input: ['ab', 'a'], expected: false }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = isAnagram(...tests[i].input);
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`validAnagram: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = isAnagram;
