var largestPrime = function(n) {
  if (n < 2) return 0;
  const isComp = new Uint8Array(n + 1);
  isComp[0] = 1;
  isComp[1] = 1;
  const lim = Math.floor(Math.sqrt(n));
  for (let i = 2; i <= lim; i++) {
    if (!isComp[i]) {
      for (let j = i * i; j <= n; j += i) {
        isComp[j] = 1;
      }
    }
  }
  let sum = 0;
  let ans = 0;
  for (let p = 2; p <= n; p++) {
    if (!isComp[p]) {
      sum += p;
      if (sum > n) break;
      if (!isComp[sum]) ans = sum;
    }
  }
  return ans;
};
