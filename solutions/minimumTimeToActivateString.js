var minTime = function(s, order, k) {
  const n = s.length;
  const total = (n * (n + 1)) / 2;
  if (total < k) return -1;
  const star = new Uint8Array(n);
  const check = (t) => {
    star.fill(0);
    for (let i = 0; i <= t; i++) star[order[i]] = 1;
    let run = 0;
    let noStar = 0;
    for (let i = 0; i < n; i++) {
      if (star[i] === 0) {
        run++;
      } else {
        noStar += (run * (run + 1)) / 2;
        run = 0;
      }
    }
    noStar += (run * (run + 1)) / 2;
    return total - noStar >= k;
  };
  let lo = 0;
  let hi = n - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (check(mid)) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ans;
};
