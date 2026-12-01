var minCost = function(nums, queries) {
  const n = nums.length;
  const closest = new Int32Array(n);
  closest[0] = 1;
  closest[n - 1] = n - 2;
  for (let i = 1; i < n - 1; i++) {
    closest[i] = nums[i] - nums[i - 1] <= nums[i + 1] - nums[i] ? i - 1 : i + 1;
  }
  const fwd = new Array(n).fill(0);
  const bwd = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    const gap = nums[i + 1] - nums[i];
    fwd[i + 1] = fwd[i] + (closest[i] === i + 1 ? 1 : gap);
    bwd[i + 1] = bwd[i] + (closest[i + 1] === i ? 1 : gap);
  }
  const res = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const l = queries[i][0], r = queries[i][1];
    res[i] = l <= r ? fwd[r] - fwd[l] : bwd[l] - bwd[r];
  }
  return res;
};
var solve = minCost;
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
module.exports = minCost;
