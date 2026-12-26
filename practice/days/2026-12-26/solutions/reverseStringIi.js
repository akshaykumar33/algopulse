var reverseStr = function(s, k) {
  const arr = s.split('');
  const n = arr.length;
  for (let i = 0; i < n; i += 2 * k) {
    let l = i;
    let r = i + k - 1 < n ? i + k - 1 : n - 1;
    while (l < r) {
      const tmp = arr[l];
      arr[l] = arr[r];
      arr[r] = tmp;
      l++;
      r--;
    }
  }
  return arr.join('');
};

if (require.main === module) {
  const tests = [
    { input: ['abcdefg', 2], expected: 'bacdfeg' },
    { input: ['abcd', 2], expected: 'bacd' }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = reverseStr(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = reverseStr;
