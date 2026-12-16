var maximumSumQueries = function(nums1, nums2, queries) {
  const n = nums1.length;
  const pts = new Array(n);
  const ySet = new Set();
  for (let i = 0; i < n; i++) {
    pts[i] = [nums1[i], nums2[i], nums1[i] + nums2[i]];
    ySet.add(nums2[i]);
  }
  for (let i = 0; i < queries.length; i++) ySet.add(queries[i][1]);
  const ys = Array.from(ySet).sort((a, b) => a - b);
  const m = ys.length;
  const getRank = (y) => {
    let lo = 0, hi = m - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ys[mid] >= y) hi = mid;
      else lo = mid + 1;
    }
    return lo + 1;
  };
  pts.sort((a, b) => b[0] - a[0]);
  const qs = queries.map((q, i) => [q[0], q[1], i]).sort((a, b) => b[0] - a[0]);
  const bit = new Int32Array(m + 1).fill(-1);
  const update = (idx, val) => {
    for (let i = idx; i > 0; i -= i & -i) {
      if (val > bit[i]) bit[i] = val;
    }
  };
  const query = (idx) => {
    let res = -1;
    for (let i = idx; i <= m; i += i & -i) {
      if (bit[i] > res) res = bit[i];
    }
    return res;
  };
  const ans = new Array(queries.length);
  let pi = 0;
  for (let i = 0; i < qs.length; i++) {
    const [qx, qy, qIdx] = qs[i];
    while (pi < n && pts[pi][0] >= qx) {
      update(getRank(pts[pi][1]), pts[pi][2]);
      pi++;
    }
    ans[qIdx] = query(getRank(qy));
  }
  return ans;
};
