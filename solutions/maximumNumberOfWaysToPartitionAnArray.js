var waysToPartition = function(nums, k) {
  const n = nums.length;
  const pref = new Array(n);
  pref[0] = nums[0];
  for (let i = 1; i < n; i++) pref[i] = pref[i - 1] + nums[i];
  const total = pref[n - 1];
  let ans = 0;
  const left = new Map();
  const right = new Map();
  for (let i = 0; i < n - 1; i++) {
    const d = 2 * pref[i] - total;
    if (d === 0) ans++;
    right.set(d, (right.get(d) || 0) + 1);
  }
  for (let i = 0; i < n; i++) {
    const delta = k - nums[i];
    const cur = (left.get(delta) || 0) + (right.get(-delta) || 0);
    if (cur > ans) ans = cur;
    if (i < n - 1) {
      const d = 2 * pref[i] - total;
      right.set(d, right.get(d) - 1);
      left.set(d, (left.get(d) || 0) + 1);
    }
  }
  return ans;
};
var solve = waysToPartition;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = waysToPartition;
