var minimumCost = function(nums, k) {
  let pre = 0n;
  for (let i = 0; i < nums.length; i++) pre += BigInt(nums[i]);
  const kb = BigInt(k);
  if (pre <= kb) return 0;
  const q = (pre - 1n) / kb;
  return Number((q * (q + 1n) / 2n) % 1000000007n);
};
var solve = minimumCost;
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
module.exports = minimumCost;
