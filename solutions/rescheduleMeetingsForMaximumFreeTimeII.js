var maxFreeTime = function(eventTime, startTime, endTime) {
  const n = startTime.length;
  const gaps = new Int32Array(n + 1);
  gaps[0] = startTime[0];
  for (let i = 1; i < n; i++) gaps[i] = startTime[i] - endTime[i - 1];
  gaps[n] = eventTime - endTime[n - 1];
  const pref = new Int32Array(n + 1);
  const suff = new Int32Array(n + 1);
  pref[0] = gaps[0];
  for (let i = 1; i <= n; i++) pref[i] = gaps[i] > pref[i - 1] ? gaps[i] : pref[i - 1];
  suff[n] = gaps[n];
  for (let i = n - 1; i >= 0; i--) suff[i] = gaps[i] > suff[i + 1] ? gaps[i] : suff[i + 1];
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const dur = endTime[i] - startTime[i];
    const base = gaps[i] + gaps[i + 1];
    const other = Math.max(i > 0 ? pref[i - 1] : 0, i + 2 <= n ? suff[i + 2] : 0);
    const total = other >= dur ? base + dur : base;
    if (total > ans) ans = total;
  }
  return ans;
};
