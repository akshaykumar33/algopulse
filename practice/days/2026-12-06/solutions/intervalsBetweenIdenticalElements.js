var getDistances = function(arr) {
  const n = arr.length;
  const groups = new Map();
  for (let i = 0; i < n; i++) {
    let g = groups.get(arr[i]);
    if (!g) {
      g = [];
      groups.set(arr[i], g);
    }
    g.push(i);
  }
  const ans = new Array(n);
  for (const idxs of groups.values()) {
    const m = idxs.length;
    let total = 0;
    for (let i = 0; i < m; i++) total += idxs[i];
    let left = 0;
    for (let i = 0; i < m; i++) {
      const idx = idxs[i];
      const right = total - left - idx;
      ans[idx] = (i * idx - left) + (right - (m - 1 - i) * idx);
      left += idx;
    }
  }
  return ans;
};
