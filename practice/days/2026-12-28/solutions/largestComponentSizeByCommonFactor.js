var largestComponentSize = function(nums) {
  let mx = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  const spf = new Int32Array(mx + 1);
  for (let i = 2; i <= mx; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i * i <= mx) {
        for (let j = i * i; j <= mx; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const parent = new Int32Array(mx + 1);
  const rank = new Int32Array(mx + 1);
  for (let i = 0; i <= mx; i++) parent[i] = i;

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const union = (a, b) => {
    let ra = find(a);
    let rb = find(b);
    if (ra === rb) return;
    if (rank[ra] < rank[rb]) {
      parent[ra] = rb;
    } else if (rank[ra] > rank[rb]) {
      parent[rb] = ra;
    } else {
      parent[rb] = ra;
      rank[ra]++;
    }
  };

  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    let cur = x;
    while (cur > 1) {
      const p = spf[cur];
      union(x, p);
      while (cur % p === 0) cur = Math.floor(cur / p);
    }
  }

  const cnt = new Int32Array(mx + 1);
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const r = find(nums[i]);
    const c = ++cnt[r];
    if (c > ans) ans = c;
  }
  return ans;
};

if (require.main === module) {
  const tests = [
    { input: [[4, 6, 15, 35]], expected: 4 },
    { input: [[20, 50, 9, 63]], expected: 2 },
    { input: [[2, 3, 6, 7, 4, 12, 21, 39]], expected: 8 },
    { input: [[1]], expected: 1 },
    { input: [[1, 2, 3, 5, 7]], expected: 1 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = largestComponentSize(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`largestComponentSizeByCommonFactor: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = largestComponentSize;
