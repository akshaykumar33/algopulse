var minCost = function(nums) {
  const n = nums.length;
  let allEqual = true;
  for (let i = 1; i < n; i++) {
    if (nums[i] !== nums[0]) {
      allEqual = false;
      break;
    }
  }
  if (allEqual) return 0;

  let minVal = Infinity;
  for (let i = 1; i < n - 1; i++) {
    if (nums[i] < minVal) minVal = nums[i];
  }
  let ans = (n - 1) * minVal;

  let prefLen = 0;
  while (prefLen < n && nums[prefLen] === nums[0]) prefLen++;
  if (prefLen >= 2) {
    const s = Math.min(prefLen - 1, n - 2);
    if (s >= 1) {
      const cost = (n - 1 - s) * nums[0];
      if (cost < ans) ans = cost;
    }
  }

  let suffLen = 0;
  while (suffLen < n && nums[n - 1 - suffLen] === nums[n - 1]) suffLen++;
  if (suffLen >= 2) {
    const p = Math.max(1, n - suffLen);
    if (p <= n - 2) {
      const cost = p * nums[n - 1];
      if (cost < ans) ans = cost;
    }
  }

  let i = 1;
  while (i < n - 1) {
    let j = i;
    while (j < n - 1 && nums[j] === nums[i]) j++;
    const r = j - 1;
    const cost = (n - 1 - (r - i)) * nums[i];
    if (cost < ans) ans = cost;
    i = j;
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(minCost(JSON.parse(lines[i]))));
    }
  }
}

module.exports = minCost;
