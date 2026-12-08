var maximumGap = function(skill, station) {
  const n = skill.length;
  const m = station.length;
  if (n <= 1) return 0;
  const pref = new Int32Array(n);
  const suf = new Int32Array(n);
  let j = 0;
  for (let i = 0; i < n; i++) {
    while (station[j] !== skill[i]) j++;
    pref[i] = j++;
  }
  j = m - 1;
  for (let i = n - 1; i >= 0; i--) {
    while (station[j] !== skill[i]) j--;
    suf[i] = j--;
  }
  let ans = 0;
  for (let i = 0; i + 1 < n; i++) {
    const gap = suf[i + 1] - pref[i];
    if (gap > ans) ans = gap;
  }
  return ans;
};
