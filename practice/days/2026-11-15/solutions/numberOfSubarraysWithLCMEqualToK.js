var subarrayLCM = function(nums, k) {
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };
  const n = nums.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let cur = 1;
    for (let j = i; j < n; j++) {
      const x = nums[j];
      if (k % x !== 0) break;
      cur = (cur / gcd(cur, x)) * x;
      if (cur === k) ans++;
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
      console.log(JSON.stringify(subarrayLCM(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = subarrayLCM;
