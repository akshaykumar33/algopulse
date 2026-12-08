var maxPrimes = function(n, s) {
  if (n < 2 || s < 2) return [];
  const comp = new Uint8Array(n + 1);
  for (let i = 2; i * i <= n; i++) {
    if (!comp[i]) {
      for (let j = i * i; j <= n; j += i) comp[j] = 1;
    }
  }
  const ans = [];
  let sum = 0;
  for (let i = 2; i <= n; i++) {
    if (!comp[i]) {
      if (sum + i <= s) {
        ans.push(i);
        sum += i;
      } else {
        break;
      }
    }
  }
  return ans;
};
