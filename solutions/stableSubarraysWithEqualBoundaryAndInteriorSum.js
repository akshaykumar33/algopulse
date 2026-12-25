var countStableSubarrays = function(capacity) {
  const n = capacity.length;
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + capacity[i];
  }

  const map = new Map();
  let ans = 0;
  for (let r = 2; r < n; r++) {
    const l = r - 2;
    const lv = capacity[l];
    const lp = pref[l + 1];
    let inner = map.get(lv);
    if (inner === undefined) {
      inner = new Map();
      map.set(lv, inner);
    }
    inner.set(lp, (inner.get(lp) || 0) + 1);

    const rv = capacity[r];
    const target = pref[r] - rv;
    const q = map.get(rv);
    if (q !== undefined) {
      const cnt = q.get(target);
      if (cnt !== undefined) ans += cnt;
    }
  }
  return ans;
};

module.exports = countStableSubarrays;
