var countPartitions = function(nums, k) {
  const n = nums.length;
  const MOD = 1000000007;
  const dp = new Int32Array(n + 1);
  const pref = new Int32Array(n + 2);
  dp[0] = 1;
  pref[1] = 1;
  const maxQ = [];
  const minQ = [];
  let maxH = 0;
  let minH = 0;
  let l = 0;
  for (let r = 0; r < n; r++) {
    while (maxQ.length > maxH && nums[maxQ[maxQ.length - 1]] <= nums[r]) maxQ.pop();
    maxQ.push(r);
    while (minQ.length > minH && nums[minQ[minQ.length - 1]] >= nums[r]) minQ.pop();
    minQ.push(r);
    while (nums[maxQ[maxH]] - nums[minQ[minH]] > k) {
      l++;
      if (maxQ[maxH] < l) maxH++;
      if (minQ[minH] < l) minH++;
    }
    let ways = pref[r + 1] - pref[l];
    if (ways < 0) ways += MOD;
    dp[r + 1] = ways;
    pref[r + 2] = (pref[r + 1] + ways) % MOD;
  }
  return dp[n];
};
