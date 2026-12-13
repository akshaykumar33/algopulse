var longestSubsequence = function(nums) {
  const n = nums.length;
  let mx = 0, mn = Infinity;
  for (const x of nums) { if (x > mx) mx = x; if (x < mn) mn = x; }
  const m = mx - mn;
  const comp = new Uint8Array(m + 1);
  comp[0] = 1;
  if (m >= 1) comp[1] = 1;
  for (let i = 2; i * i <= m; i++) {
    if (!comp[i]) for (let j = i * i; j <= m; j += i) comp[j] = 1;
  }
  const dp = new Int32Array(n).fill(1);
  let ans = 1;
  for (let i = 1; i < n; i++) {
    const v = nums[i];
    let best = 1;
    for (let j = 0; j < i; j++) {
      const diff = v > nums[j] ? v - nums[j] : nums[j] - v;
      if (!comp[diff] && dp[j] + 1 > best) best = dp[j] + 1;
    }
    dp[i] = best;
    if (best > ans) ans = best;
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  let data = '';
  try { data = fs.readFileSync(0, 'utf-8').trim(); } catch (_) {}
  const out = [];
  for (const line of data.split(/\r?\n/)) {
    if (line.trim()) out.push(longestSubsequence(JSON.parse(line)));
  }
  console.log(out.join('\n'));
}

module.exports = longestSubsequence;
