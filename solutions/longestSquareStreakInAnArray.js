var longestSquareStreak = function(nums) {
  const MAX = 100000;
  const seen = new Uint8Array(MAX + 1);
  for (let i = 0; i < nums.length; i++) {
    seen[nums[i]] = 1;
  }

  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    let cur = nums[i];
    let len = 0;
    while (cur <= MAX && seen[cur]) {
      len++;
      if (cur > 316) break;
      cur *= cur;
    }
    if (len > best) best = len;
  }

  return best >= 2 ? best : -1;
};

module.exports = longestSquareStreak;
