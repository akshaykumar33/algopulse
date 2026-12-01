var countExcellentPairs = function(nums, k) {
  const seen = new Set(nums);
  const cnt = new Array(32).fill(0);
  for (let x of seen) {
    let b = 0;
    while (x > 0) {
      x &= x - 1;
      b++;
    }
    cnt[b]++;
  }
  let ans = 0;
  for (let i = 0; i < 32; i++) {
    if (cnt[i] === 0) continue;
    for (let j = 0; j < 32; j++) {
      if (i + j >= k) ans += cnt[i] * cnt[j];
    }
  }
  return ans;
};
var solve = countExcellentPairs;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = countExcellentPairs;
