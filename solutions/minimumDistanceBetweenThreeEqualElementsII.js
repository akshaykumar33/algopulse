var minimumDistance = function(nums) {
  const n = nums.length;
  let minDist = Infinity;
  const last1 = new Int32Array(n + 1).fill(-1);
  const last2 = new Int32Array(n + 1).fill(-1);

  for (let i = 0; i < n; i++) {
    const v = nums[i];
    if (last2[v] !== -1) {
      const d = 2 * (i - last2[v]);
      if (d < minDist) minDist = d;
    }
    last2[v] = last1[v];
    last1[v] = i;
  }

  return minDist === Infinity ? -1 : minDist;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(minimumDistance(JSON.parse(lines[i]))));
    }
  }
}

module.exports = minimumDistance;
