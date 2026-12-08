var maxEqualAdjacentPairs = function(nums) {
  const n = nums.length;
  let base = 0;
  const adj = new Map();
  let bestDelta = 0;
  const addEdge = (u, v) => {
    let m = adj.get(u);
    if (!m) {
      m = new Map();
      adj.set(u, m);
    }
    const c = (m.get(v) || 0) + 1;
    m.set(v, c);
    if (c > bestDelta) bestDelta = c;
  };
  for (let i = 0; i + 1 < n; i++) {
    const a = nums[i];
    const b = nums[i + 1];
    if (a === b) {
      base++;
    } else {
      addEdge(a, b);
      addEdge(b, a);
    }
  }
  return base + bestDelta;
};
