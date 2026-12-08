var maximumJumps = function(nums, target) {
  const n = nums.length;
  const dp = new Int32Array(n).fill(-1);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    if (dp[i] === -1) continue;
    const cur = dp[i] + 1;
    for (let j = i + 1; j < n; j++) {
      const d = nums[j] - nums[i];
      if (d >= -target && d <= target && cur > dp[j]) {
        dp[j] = cur;
      }
    }
  }
  return dp[n - 1];
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(maximumJumps(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = maximumJumps;
