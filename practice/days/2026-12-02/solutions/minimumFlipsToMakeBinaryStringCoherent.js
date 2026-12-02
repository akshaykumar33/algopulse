var minFlips = function(s) {
  const n = s.length;
  let ones = 0;
  for (let i = 0; i < n; i++) {
    if (s.charCodeAt(i) === 49) ones++;
  }
  let ans = Math.min(ones > 0 ? ones - 1 : 0, n - ones);
  if (n >= 2) {
    const endOnes = (s.charCodeAt(0) === 49 ? 1 : 0) + (s.charCodeAt(n - 1) === 49 ? 1 : 0);
    const costTwo = 2 - endOnes + (ones - endOnes);
    if (costTwo < ans) ans = costTwo;
  }
  return ans;
};
