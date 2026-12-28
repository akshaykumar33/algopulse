var numSquarefulPerms = function(nums) {
  const n = nums.length;
  const freq = new Map();
  for (let i = 0; i < n; i++) {
    freq.set(nums[i], (freq.get(nums[i]) || 0) + 1);
  }
  const vals = Array.from(freq.keys());
  const counts = vals.map((v) => freq.get(v));
  const m = vals.length;
  const adj = Array.from({ length: m }, () => []);
  const isSq = (x) => {
    const r = Math.floor(Math.sqrt(x));
    return r * r === x;
  };
  for (let i = 0; i < m; i++) {
    for (let j = i; j < m; j++) {
      if (isSq(vals[i] + vals[j])) {
        adj[i].push(j);
        if (i !== j) adj[j].push(i);
      }
    }
  }
  let ans = 0;
  const dfs = (u, left) => {
    if (left === 0) {
      ans++;
      return;
    }
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (counts[v] > 0) {
        counts[v]--;
        dfs(v, left - 1);
        counts[v]++;
      }
    }
  };
  for (let i = 0; i < m; i++) {
    counts[i]--;
    dfs(i, n - 1);
    counts[i]++;
  }
  return ans;
};

if (require.main === module) {
  const tests = [
    { input: [[1, 17, 8]], expected: 2 },
    { input: [[2, 2, 2]], expected: 1 },
    { input: [[0, 0, 0, 1, 1, 1]], expected: 4 },
    { input: [[5]], expected: 1 },
    { input: [[1, 1, 8, 1, 8]], expected: 1 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = numSquarefulPerms(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`numberOfSquarefulArrays: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = numSquarefulPerms;
