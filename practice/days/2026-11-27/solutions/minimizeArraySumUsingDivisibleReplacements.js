var minArraySum = function(nums) {
  let mx = 0;
  for (let i = 0; i < nums.length; i++) if (nums[i] > mx) mx = nums[i];
  const has = new Uint8Array(mx + 1);
  for (let i = 0; i < nums.length; i++) has[nums[i]] = 1;
  const best = new Int32Array(mx + 1);
  for (let d = 1; d <= mx; d++) {
    if (!has[d]) continue;
    for (let m = d; m <= mx; m += d) {
      if (best[m] === 0) best[m] = d;
    }
  }
  let ans = 0;
  for (let i = 0; i < nums.length; i++) ans += best[nums[i]];
  return ans;
};
var solve = minArraySum;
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
module.exports = minArraySum;
