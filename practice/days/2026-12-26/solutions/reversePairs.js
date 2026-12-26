var reversePairs = function(nums) {
  const n = nums.length;
  if (n < 2) return 0;
  const arr = nums.slice();
  const tmp = new Array(n);

  const sort = (l, r) => {
    if (l >= r) return 0;
    const m = (l + r) >> 1;
    let cnt = sort(l, m) + sort(m + 1, r);
    let j = m + 1;
    for (let i = l; i <= m; i++) {
      while (j <= r && arr[i] > 2 * arr[j]) j++;
      cnt += j - (m + 1);
    }
    let i = l;
    let k = m + 1;
    let p = l;
    while (i <= m && k <= r) {
      if (arr[i] <= arr[k]) tmp[p++] = arr[i++];
      else tmp[p++] = arr[k++];
    }
    while (i <= m) tmp[p++] = arr[i++];
    while (k <= r) tmp[p++] = arr[k++];
    for (let x = l; x <= r; x++) arr[x] = tmp[x];
    return cnt;
  };

  return sort(0, n - 1);
};

if (require.main === module) {
  const tests = [
    { input: [[1, 3, 2, 3, 1]], expected: 2 },
    { input: [[2, 4, 3, 5, 1]], expected: 3 },
    { input: [[2147483647, 2147483647, 2147483647, 2147483647, 2147483647, 2147483647]], expected: 0 },
    { input: [[-5, -5]], expected: 1 }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = reversePairs(...t.input);
    const ok = JSON.stringify(got) === JSON.stringify(t.expected);
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = reversePairs;
