var checkPerfectNumber = function(num) {
  if (num <= 1) return false;
  let sum = 1;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
      sum += i;
      const other = num / i;
      if (other !== i) sum += other;
    }
  }
  return sum === num;
};

if (require.main === module) {
  const tests = [
    { input: [28], expected: true },
    { input: [7], expected: false },
    { input: [1], expected: false },
    { input: [6], expected: true }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = checkPerfectNumber(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = checkPerfectNumber;
