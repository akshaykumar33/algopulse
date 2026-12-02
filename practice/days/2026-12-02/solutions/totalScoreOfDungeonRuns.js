var totalScore = function(hp, damage, requirement) {
  const n = damage.length;
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + damage[i];
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const need = pref[i + 1] + requirement[i] - hp;
    if (pref[i] < need) continue;
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pref[mid] >= need) hi = mid;
      else lo = mid + 1;
    }
    ans += i - lo + 1;
  }
  return ans;
};
