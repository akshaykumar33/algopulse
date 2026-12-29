var distributeCandies = function(candies, num_people) {
  const ans = new Array(num_people).fill(0);
  let give = 1;
  let idx = 0;
  while (candies > 0) {
    const cur = candies < give ? candies : give;
    ans[idx] += cur;
    candies -= cur;
    give++;
    idx++;
    if (idx === num_people) idx = 0;
  }
  return ans;
};

if (require.main === module) {
  const testCases = [
    { input: [7, 4], expected: [1, 2, 3, 1] },
    { input: [10, 3], expected: [5, 2, 3] }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = distributeCandies(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} #${idx + 1}: expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = distributeCandies;
