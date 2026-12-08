var minimumCost = function(s, t, flipCost, swapCost, crossCost) {
  let c01 = 0;
  let c10 = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== t[i]) {
      if (s[i] === '0') c01++;
      else c10++;
    }
  }
  const pairs = c01 < c10 ? c01 : c10;
  const rem = Math.abs(c01 - c10);
  const pairCost = swapCost < 2 * flipCost ? swapCost : 2 * flipCost;
  const samePairCost = crossCost + swapCost < 2 * flipCost ? crossCost + swapCost : 2 * flipCost;
  return pairs * pairCost + Math.floor(rem / 2) * samePairCost + (rem & 1) * flipCost;
};
