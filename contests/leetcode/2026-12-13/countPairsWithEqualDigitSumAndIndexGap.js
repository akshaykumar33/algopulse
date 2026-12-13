var countPairs = function(nums, d) {
  const n = nums.length;
  const ds = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    let x = nums[i], s = 0;
    while (x > 0) { s += x % 10; x = Math.floor(x / 10); }
    ds[i] = s;
  }
  const cnt = new Int32Array(100);
  let ans = 0;
  for (let j = d; j < n; j++) {
    cnt[ds[j - d]]++;
    ans += cnt[ds[j]];
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  let data = '';
  try { data = fs.readFileSync(0, 'utf-8').trim(); } catch (_) {}
  const out = [];
  for (const line of data.split(/\r?\n/)) {
    if (line.trim()) out.push(countPairs(...JSON.parse(line)));
  }
  console.log(out.join('\n'));
}

module.exports = countPairs;
