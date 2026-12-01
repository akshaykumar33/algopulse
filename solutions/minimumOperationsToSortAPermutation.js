var minOperations = function(nums) {
  const n = nums.length;
  if (n === 1) return 0;
  const d = (nums[1] - nums[0] + n) % n;
  if (d !== 1 && d !== n - 1) return -1;
  for (let i = 1; i < n; i++) {
    if (nums[i] !== (nums[i - 1] + d) % n) return -1;
  }
  const p = (n - nums[0]) % n;
  if (d === 1) {
    if (n === 2) return p;
    return p === 0 ? 0 : Math.min(p, 2 + n - p);
  }
  const z = nums[0];
  return 1 + Math.min((z + 1) % n, n - 1 - z);
};
var solve = minOperations;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    const res = solve(...parsed);
    console.log(JSON.stringify(res));
  }
}
module.exports = minOperations;
