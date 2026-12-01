var maxSumOfThreeSubarrays = function(nums, k) {
  const n = nums.length;
  const m = n - k + 1;
  const w = new Int32Array(m);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += nums[i];
    if (i >= k) sum -= nums[i - k];
    if (i >= k - 1) w[i - k + 1] = sum;
  }
  const left = new Int32Array(m);
  let best = 0;
  for (let i = 0; i < m; i++) {
    if (w[i] > w[best]) best = i;
    left[i] = best;
  }
  const right = new Int32Array(m);
  best = m - 1;
  for (let i = m - 1; i >= 0; i--) {
    if (w[i] >= w[best]) best = i;
    right[i] = best;
  }
  let maxSum = -1;
  let ans = [0, 0, 0];
  for (let j = k; j <= m - 1 - k; j++) {
    const l = left[j - k];
    const r = right[j + k];
    const total = w[l] + w[j] + w[r];
    if (total > maxSum) {
      maxSum = total;
      ans[0] = l;
      ans[1] = j;
      ans[2] = r;
    }
  }
  return ans;
};
var solve = maxSumOfThreeSubarrays;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = maxSumOfThreeSubarrays;
