var numberOfGoodPartitions = function(nums) {
  const last = new Map();
  const n = nums.length;
  for (let i = 0; i < n; i++) last.set(nums[i], i);
  let end = 0, cnt = 0;
  for (let i = 0; i < n; i++) {
    const l = last.get(nums[i]);
    if (l > end) end = l;
    if (i === end) cnt++;
  }
  let ans = 1;
  const MOD = 1000000007;
  for (let i = 0; i < cnt - 1; i++) ans = (ans * 2) % MOD;
  return ans;
};
