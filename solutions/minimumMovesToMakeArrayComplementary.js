var minMoves = function(nums, limit) {
  const n = nums.length;
  const maxT = 2 * limit;
  const diff = new Int32Array(maxT + 2);

  const half = n / 2;
  for (let i = 0; i < half; i++) {
    let a = nums[i];
    let b = nums[n - 1 - i];
    if (a > b) {
      const tmp = a;
      a = b;
      b = tmp;
    }

    diff[2] += 2;
    diff[a + 1] -= 1;
    diff[a + b] -= 1;
    diff[a + b + 1] += 1;
    diff[b + limit + 1] += 1;
  }

  let minOps = Infinity;
  let cur = 0;
  for (let t = 2; t <= maxT; t++) {
    cur += diff[t];
    if (cur < minOps) minOps = cur;
  }

  return minOps;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(minMoves(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = minMoves;
