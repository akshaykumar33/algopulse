var maxScore = function(nums) {
  const n = nums.length;
  if (n === 0) return 0;
  if (n === 1) return nums[0] * nums[0];

  const gcd = (a, b) => b === 0n ? a : gcd(b, a % b);
  const lcm = (a, b) => (a === 0n || b === 0n) ? 0n : (a / gcd(a, b)) * b;

  const getScore = (skipIdx) => {
    let g = 0n;
    let l = 0n;
    let first = true;

    for (let i = 0; i < n; i++) {
      if (i === skipIdx) continue;
      const v = BigInt(nums[i]);
      if (first) {
        g = v;
        l = v;
        first = false;
      } else {
        g = gcd(g, v);
        l = lcm(l, v);
      }
    }

    return g * l;
  };

  let best = getScore(-1);
  for (let i = 0; i < n; i++) {
    const cur = getScore(i);
    if (cur > best) best = cur;
  }

  return Number(best);
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(maxScore(JSON.parse(lines[i]))));
    }
  }
}

module.exports = maxScore;
