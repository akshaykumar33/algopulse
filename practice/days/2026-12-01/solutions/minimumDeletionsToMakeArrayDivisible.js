var minOperations = function(nums, numsDivide) {
  function gcd(a, b) {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  }

  let g = 0;
  for (let i = 0; i < numsDivide.length; i++) {
    g = gcd(g, numsDivide[i]);
    if (g === 1) break;
  }

  let mn = Infinity;
  for (let i = 0; i < nums.length; i++) {
    if (g % nums[i] === 0 && nums[i] < mn) {
      mn = nums[i];
    }
  }

  if (mn === Infinity) return -1;

  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < mn) ans++;
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      console.log(JSON.stringify(minOperations(parsed[0], parsed[1])));
    }
  } catch (e) {}
}

module.exports = minOperations;
