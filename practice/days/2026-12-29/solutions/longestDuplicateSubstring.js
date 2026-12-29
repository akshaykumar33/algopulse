var longestDupSubstring = function(s) {
  const n = s.length;
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = s.charCodeAt(i) - 96;

  const base1 = 131;
  const mod1 = 1000000007;
  const base2 = 137;
  const mod2 = 1000000009;

  const check = (len) => {
    let h1 = 0;
    let h2 = 0;
    let p1 = 1;
    let p2 = 1;
    for (let i = 0; i < len; i++) {
      h1 = (h1 * base1 + arr[i]) % mod1;
      h2 = (h2 * base2 + arr[i]) % mod2;
      if (i > 0) {
        p1 = (p1 * base1) % mod1;
        p2 = (p2 * base2) % mod2;
      }
    }
    const seen = new Map();
    seen.set(h1, [h2]);
    for (let i = len; i < n; i++) {
      h1 = (h1 - arr[i - len] * p1) % mod1;
      if (h1 < 0) h1 += mod1;
      h1 = (h1 * base1 + arr[i]) % mod1;

      h2 = (h2 - arr[i - len] * p2) % mod2;
      if (h2 < 0) h2 += mod2;
      h2 = (h2 * base2 + arr[i]) % mod2;

      const list = seen.get(h1);
      if (list !== undefined) {
        for (let j = 0; j < list.length; j++) {
          if (list[j] === h2) return i - len + 1;
        }
        list.push(h2);
      } else {
        seen.set(h1, [h2]);
      }
    }
    return -1;
  };

  let lo = 1;
  let hi = n - 1;
  let bestLen = 0;
  let bestStart = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const pos = check(mid);
    if (pos !== -1) {
      bestLen = mid;
      bestStart = pos;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return bestLen > 0 ? s.slice(bestStart, bestStart + bestLen) : '';
};

if (require.main === module) {
  const testCases = [
    { input: ['banana'], expected: 'ana' },
    { input: ['abcd'], expected: '' },
    { input: ['aaaa'], expected: 'aaa' }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = longestDupSubstring(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = longestDupSubstring;
