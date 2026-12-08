var countWays = function(nums) {
  const n = nums.length;
  const a = Int32Array.from(nums).sort();
  let ans = a[0] > 0 ? 1 : 0;
  for (let k = 1; k < n; k++) {
    if (a[k - 1] < k && k < a[k]) ans++;
  }
  if (a[n - 1] < n) ans++;
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(countWays(JSON.parse(lines[i]))));
    }
  }
}

module.exports = countWays;
