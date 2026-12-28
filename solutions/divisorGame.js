var divisorGame = function(n) {
  return n % 2 === 0;
};

if (require.main === module) {
  const tests = [
    { input: [2], expected: true },
    { input: [3], expected: false },
    { input: [1], expected: false },
    { input: [4], expected: true }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = divisorGame(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`divisorGame: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = divisorGame;
