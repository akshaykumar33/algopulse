var findRelativeRanks = function(score) {
  const n = score.length;
  const idx = Array.from({ length: n }, (_, i) => i);
  idx.sort((a, b) => score[b] - score[a]);
  const ans = new Array(n);
  for (let r = 0; r < n; r++) {
    const i = idx[r];
    if (r === 0) ans[i] = 'Gold Medal';
    else if (r === 1) ans[i] = 'Silver Medal';
    else if (r === 2) ans[i] = 'Bronze Medal';
    else ans[i] = String(r + 1);
  }
  return ans;
};

if (require.main === module) {
  const tests = [
    { input: [[5, 4, 3, 2, 1]], expected: ['Gold Medal', 'Silver Medal', 'Bronze Medal', '4', '5'] },
    { input: [[10, 3, 8, 9, 4]], expected: ['Gold Medal', '5', 'Bronze Medal', 'Silver Medal', '4'] }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = findRelativeRanks(...t.input);
    const ok = JSON.stringify(got) === JSON.stringify(t.expected);
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = findRelativeRanks;
