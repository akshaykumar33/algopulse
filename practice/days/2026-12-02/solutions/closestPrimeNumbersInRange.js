var closestPrimes = function(left, right) {
  if (right < 2) return [-1, -1];
  const isComp = new Uint8Array(right + 1);
  isComp[0] = 1;
  isComp[1] = 1;
  const lim = Math.floor(Math.sqrt(right));
  for (let i = 2; i <= lim; i++) {
    if (!isComp[i]) {
      for (let j = i * i; j <= right; j += i) {
        isComp[j] = 1;
      }
    }
  }
  let prev = -1;
  let bestDiff = Infinity;
  const ans = [-1, -1];
  const start = left < 2 ? 2 : left;
  for (let p = start; p <= right; p++) {
    if (!isComp[p]) {
      if (prev !== -1) {
        const d = p - prev;
        if (d < bestDiff) {
          bestDiff = d;
          ans[0] = prev;
          ans[1] = p;
          if (bestDiff === 1 || (bestDiff === 2 && prev >= 3)) break;
        }
      }
      prev = p;
    }
  }
  return ans;
};
