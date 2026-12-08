var solveQueries = function(nums, queries) {
  const n = nums.length;
  const pos = new Map();
  for (let i = 0; i < n; i++) {
    let arr = pos.get(nums[i]);
    if (!arr) {
      arr = [];
      pos.set(nums[i], arr);
    }
    arr.push(i);
  }
  const dist = new Int32Array(n).fill(-1);
  for (const arr of pos.values()) {
    const m = arr.length;
    if (m < 2) continue;
    for (let i = 0; i < m; i++) {
      const prev = arr[(i - 1 + m) % m];
      const next = arr[(i + 1) % m];
      const d1 = (arr[i] - prev + n) % n;
      const d2 = (next - arr[i] + n) % n;
      dist[arr[i]] = d1 < d2 ? d1 : d2;
    }
  }
  return queries.map((q) => dist[q]);
};
