var isArraySpecial = function(nums, queries) {
  const n = nums.length;
  const pref = new Int32Array(n);
  for (let i = 0; i < n - 1; i++) {
    const bad = ((nums[i] ^ nums[i + 1]) & 1) === 0 ? 1 : 0;
    pref[i + 1] = pref[i] + bad;
  }

  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const [from, to] = queries[i];
    if (from === to) {
      ans[i] = true;
    } else {
      ans[i] = (pref[to] - pref[from]) === 0;
    }
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(isArraySpecial(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = isArraySpecial;
