var longestArithmetic = function(nums) {
  const n = nums.length;
  if (n <= 2) return n;

  const diff = new Int32Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    diff[i] = nums[i + 1] - nums[i];
  }

  const leftRun = new Int32Array(n - 1);
  leftRun[0] = 1;
  for (let i = 1; i < n - 1; i++) {
    leftRun[i] = diff[i] === diff[i - 1] ? leftRun[i - 1] + 1 : 1;
  }

  const rightRun = new Int32Array(n - 1);
  rightRun[n - 2] = 1;
  for (let i = n - 3; i >= 0; i--) {
    rightRun[i] = diff[i] === diff[i + 1] ? rightRun[i + 1] + 1 : 1;
  }

  let maxRun = 0;
  for (let i = 0; i < n - 1; i++) {
    if (leftRun[i] > maxRun) maxRun = leftRun[i];
  }

  let ans = Math.min(n, maxRun + 2);

  for (let k = 1; k < n - 1; k++) {
    const s = nums[k + 1] - nums[k - 1];
    if (s % 2 === 0) {
      const d = s / 2;
      const l = (k - 2 >= 0 && diff[k - 2] === d) ? leftRun[k - 2] : 0;
      const r = (k + 1 < n - 1 && diff[k + 1] === d) ? rightRun[k + 1] : 0;
      const len = l + r + 3;
      if (len > ans) ans = len;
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
      console.log(JSON.stringify(longestArithmetic(JSON.parse(lines[i]))));
    }
  }
}

module.exports = longestArithmetic;
