var maxEqualFreq = function(nums) {
  const n = nums.length;
  const cnt = new Int32Array(100001);
  const freq = new Int32Array(n + 1);
  let maxFreq = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    const old = cnt[x];
    if (old > 0) freq[old]--;
    const cur = old + 1;
    cnt[x] = cur;
    freq[cur]++;
    if (cur > maxFreq) maxFreq = cur;
    const len = i + 1;
    if (
      maxFreq === 1 ||
      (freq[maxFreq] * maxFreq + 1 === len && freq[1] === 1) ||
      (freq[maxFreq] === 1 && freq[maxFreq - 1] * (maxFreq - 1) + maxFreq === len)
    ) {
      ans = len;
    }
  }
  return ans;
};
