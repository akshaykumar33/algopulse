var maxTotalFruits = function(fruits, startPos, k) {
  const n = fruits.length;
  let ans = 0;
  let sum = 0;
  let l = 0;

  const minSteps = (left, right) => {
    const pL = fruits[left][0];
    const pR = fruits[right][0];
    return pR - pL + Math.min(Math.abs(startPos - pL), Math.abs(startPos - pR));
  };

  for (let r = 0; r < n; r++) {
    sum += fruits[r][1];
    while (l <= r && minSteps(l, r) > k) {
      sum -= fruits[l][1];
      l++;
    }
    if (sum > ans) ans = sum;
  }

  return ans;
};
