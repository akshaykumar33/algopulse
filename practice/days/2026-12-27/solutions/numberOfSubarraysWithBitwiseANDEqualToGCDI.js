var countSubarrays = function(nums) {
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };
  let prev = [];
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const next = [];
    for (let j = 0; j < prev.length; j++) {
      const a = prev[j][0] & x;
      const g = gcd(prev[j][1], x);
      const c = prev[j][2];
      const len = next.length;
      if (len > 0 && next[len - 1][0] === a && next[len - 1][1] === g) {
        next[len - 1][2] += c;
      } else {
        next.push([a, g, c]);
      }
    }
    const len = next.length;
    if (len > 0 && next[len - 1][0] === x && next[len - 1][1] === x) {
      next[len - 1][2] += 1;
    } else {
      next.push([x, x, 1]);
    }
    for (let j = 0; j < next.length; j++) {
      if (next[j][0] === next[j][1]) ans += next[j][2];
    }
    prev = next;
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [[2, 6, 3]], expected: 4 },
    { input: [[1, 3, 7]], expected: 5 },
    { input: [[4, 4, 4]], expected: 6 }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = countSubarrays(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = countSubarrays;
