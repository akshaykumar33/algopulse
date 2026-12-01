var countSubarrays = function(nums, k) {
  const n = nums.length;
  const maxDeque = new Int32Array(n);
  const minDeque = new Int32Array(n);
  let maxHead = 0, maxTail = 0;
  let minHead = 0, minTail = 0;

  let ans = 0;
  let l = 0;

  for (let r = 0; r < n; r++) {
    const v = nums[r];

    while (maxTail > maxHead && nums[maxDeque[maxTail - 1]] <= v) maxTail--;
    maxDeque[maxTail++] = r;

    while (minTail > minHead && nums[minDeque[minTail - 1]] >= v) minTail--;
    minDeque[minTail++] = r;

    while (l <= r) {
      const curMax = nums[maxDeque[maxHead]];
      const curMin = nums[minDeque[minHead]];
      const cost = (curMax - curMin) * (r - l + 1);
      if (cost <= k) break;

      l++;
      if (maxDeque[maxHead] < l) maxHead++;
      if (minDeque[minHead] < l) minHead++;
    }

    ans += (r - l + 1);
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(countSubarrays(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = countSubarrays;
