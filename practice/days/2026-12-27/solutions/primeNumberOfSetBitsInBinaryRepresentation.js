var countPrimeSetBits = function(left, right) {
  const primeMask = 665772;
  let ans = 0;
  for (let i = left; i <= right; i++) {
    let x = i;
    let bits = 0;
    while (x > 0) {
      x &= x - 1;
      bits++;
    }
    if ((primeMask >> bits) & 1) ans++;
  }
  return ans;
};
