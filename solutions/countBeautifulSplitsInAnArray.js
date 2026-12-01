var beautifulSplits = function(nums) {
  const n = nums.length;
  const lcp = Array.from({ length: n + 1 }, () => new Int16Array(n + 1));

  for (let i = n - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (nums[i] === nums[j]) {
        lcp[i][j] = 1 + lcp[i + 1][j + 1];
      }
    }
  }

  let ans = 0;
  for (let i = 1; i <= n - 2; i++) {
    for (let j = i + 1; j <= n - 1; j++) {
      const len1 = i;
      const len2 = j - i;
      const len3 = n - j;

      const cond1 = len1 <= len2 && lcp[0][i] >= len1;
      const cond2 = len2 <= len3 && lcp[i][j] >= len2;

      if (cond1 || cond2) {
        ans++;
      }
    }
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(beautifulSplits(JSON.parse(lines[i]))));
    }
  }
}

module.exports = beautifulSplits;
