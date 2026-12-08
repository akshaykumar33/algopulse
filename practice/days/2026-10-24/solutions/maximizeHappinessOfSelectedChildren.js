var maximumHappinessSum = function(happiness, k) {
  happiness.sort((a, b) => b - a);
  let ans = 0;
  for (let i = 0; i < k; i++) {
    const v = happiness[i] - i;
    if (v <= 0) break;
    ans += v;
  }
  return ans;
};
