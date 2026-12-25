var maxSum = function(nums, k, m) {
  const n = nums.length;
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + nums[i];
  }

  const NEG_INF = -1e15;
  let prev = new Float64Array(n + 1);
  let cur = new Float64Array(n + 1);

  for (let j = 1; j <= k; j++) {
    cur.fill(NEG_INF);
    let best = NEG_INF;
    const start = j * m;
    for (let i = start; i <= n; i++) {
      const cand = prev[i - m] - pref[i - m];
      if (cand > best) best = cand;
      const take = pref[i] + best;
      const skip = cur[i - 1];
      cur[i] = take > skip ? take : skip;
    }
    const tmp = prev;
    prev = cur;
    cur = tmp;
  }

  return prev[n];
};

module.exports = maxSum;
