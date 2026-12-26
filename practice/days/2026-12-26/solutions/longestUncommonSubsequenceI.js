var findLUSlength = function(a, b) {
  if (a === b) return -1;
  return a.length > b.length ? a.length : b.length;
};

if (require.main === module) {
  const tests = [
    { input: ['aba', 'cdc'], expected: 3 },
    { input: ['aaa', 'bbb'], expected: 3 },
    { input: ['aaa', 'aaa'], expected: -1 }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = findLUSlength(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = findLUSlength;
