var convertToBase7 = function(num) {
  if (num === 0) return '0';
  const neg = num < 0;
  let x = neg ? -num : num;
  const digits = [];
  while (x > 0) {
    digits.push(x % 7);
    x = Math.floor(x / 7);
  }
  digits.reverse();
  return (neg ? '-' : '') + digits.join('');
};

if (require.main === module) {
  const tests = [
    { input: [100], expected: '202' },
    { input: [-7], expected: '-10' },
    { input: [0], expected: '0' }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = convertToBase7(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = convertToBase7;
