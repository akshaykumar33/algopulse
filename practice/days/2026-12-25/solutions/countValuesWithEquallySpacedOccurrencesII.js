var countSpecialIntegers = function(nums) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    let info = map.get(x);
    if (info === undefined) {
      map.set(x, [1, i, -1]);
    } else {
      info[0]++;
      const d = i - info[1];
      info[1] = i;
      if (info[2] === -1) {
        info[2] = d;
      } else if (info[2] !== d) {
        info[2] = -2;
      }
    }
  }

  let ans = 0;
  for (const info of map.values()) {
    if (info[0] >= 3 && info[2] > 0) {
      ans++;
    }
  }
  return ans;
};

module.exports = countSpecialIntegers;
