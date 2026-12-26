var checkRecord = function(s) {
  let absent = 0;
  let late = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === 'A') {
      absent++;
      if (absent >= 2) return false;
      late = 0;
    } else if (ch === 'L') {
      late++;
      if (late >= 3) return false;
    } else {
      late = 0;
    }
  }
  return true;
};

if (require.main === module) {
  const tests = [
    { input: ['PPALLP'], expected: true },
    { input: ['PPALLL'], expected: false },
    { input: ['AA'], expected: false }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = checkRecord(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = checkRecord;
