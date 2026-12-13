var longestSubsequence = function(nums) {
  const n = nums.length;
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) for (let j = i * i; j <= n; j += i) isPrime[j] = false;
  }
  const dp = new Array(n).fill(1);
  let ans = 1;
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (isPrime[i - j] && dp[j] + 1 > dp[i]) dp[i] = dp[j] + 1;
    }
    if (dp[i] > ans) ans = dp[i];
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
