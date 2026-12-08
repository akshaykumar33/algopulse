var maximizeSum = function(nums, k) {
  const n = nums.length;
  const gains = new Float64Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    total += x;
    const d = String(x).split('');
    d.sort((a, b) => (b < a ? -1 : b > a ? 1 : 0));
    gains[i] = parseInt(d.join(''), 10) - x;
  }
  gains.sort();
  for (let i = 0; i < k; i++) total += gains[n - 1 - i];
  return total;
};
