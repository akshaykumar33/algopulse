var weightedSum = function(parent, nums) {
  const n = parent.length;
  const depth = new Int32Array(n);
  depth[0] = 1;

  const getDepth = (u) => {
    if (depth[u] !== 0) return depth[u];
    return depth[u] = 1 + getDepth(parent[u]);
  };

  let h = 0;
  for (let i = 0; i < n; i++) {
    const d = getDepth(i);
    if (d > h) h = d;
  }

  let total = 0n;
  for (let i = 0; i < n; i++) {
    const weight = BigInt(h - depth[i] + 1);
    total += BigInt(nums[i]) * weight;
  }

  return Number(total);
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(weightedSum(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = weightedSum;
