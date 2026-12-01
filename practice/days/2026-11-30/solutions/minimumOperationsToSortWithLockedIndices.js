var minOperations = function(nums, locked, k) {
  const n = nums.length;
  let maxPref = 0;
  let unlocksNeeded = 0;

  for (let i = 0; i < n; i++) {
    if (nums[i] > maxPref) maxPref = nums[i];
    if (locked[i] === 1) {
      if (!(nums[i] === i + 1 && maxPref === i + 1)) {
        unlocksNeeded++;
      }
    }
  }

  if (unlocksNeeded > k) return -1;

  const bit = new Int32Array(n + 1);
  const add = (idx) => {
    for (let i = idx; i <= n; i += i & -i) bit[i]++;
  };
  const query = (idx) => {
    let sum = 0;
    for (let i = idx; i > 0; i -= i & -i) sum += bit[i];
    return sum;
  };

  let swaps = 0;
  for (let i = n - 1; i >= 0; i--) {
    swaps += query(nums[i] - 1);
    add(nums[i]);
  }

  return unlocksNeeded + swaps;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 3) {
      console.log(JSON.stringify(minOperations(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]))));
    }
  }
}

module.exports = minOperations;
