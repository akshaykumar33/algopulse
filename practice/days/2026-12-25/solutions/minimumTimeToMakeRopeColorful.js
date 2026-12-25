var minCost = function(colors, neededTime) {
  const n = colors.length;
  let ans = 0;
  let prevMax = neededTime[0];
  for (let i = 1; i < n; i++) {
    if (colors[i] === colors[i - 1]) {
      const cur = neededTime[i];
      if (cur < prevMax) {
        ans += cur;
      } else {
        ans += prevMax;
        prevMax = cur;
      }
    } else {
      prevMax = neededTime[i];
    }
  }
  return ans;
};

module.exports = minCost;
