var judgeCircle = function(moves) {
  let x = 0;
  let y = 0;
  for (let i = 0; i < moves.length; i++) {
    const ch = moves[i];
    if (ch === 'U') y++;
    else if (ch === 'D') y--;
    else if (ch === 'R') x++;
    else x--;
  }
  return x === 0 && y === 0;
};

if (require.main === module) {
  const testCases = [
    { input: ['UD'], expected: true },
    { input: ['LL'], expected: false }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = judgeCircle(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = judgeCircle;
