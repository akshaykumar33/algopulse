var canTraverseAllPairs = function(nums) {
  const n = nums.length;
  if (n === 1) return true;
  let maxV = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] === 1) return false;
    if (nums[i] > maxV) maxV = nums[i];
  }
  const spf = new Int32Array(maxV + 1);
  for (let i = 2; i <= maxV; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i * i <= maxV) {
        for (let j = i * i; j <= maxV; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const parent = new Int32Array(n);
  const size = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    parent[i] = i;
    size[i] = 1;
  }
  let comps = n;
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const union = (a, b) => {
    let ra = find(a);
    let rb = find(b);
    if (ra === rb) return;
    if (size[ra] < size[rb]) {
      const t = ra;
      ra = rb;
      rb = t;
    }
    parent[rb] = ra;
    size[ra] += size[rb];
    comps--;
  };
  const owner = new Int32Array(maxV + 1).fill(-1);
  for (let i = 0; i < n; i++) {
    let x = nums[i];
    while (x > 1) {
      const p = spf[x];
      while (x % p === 0) x = (x / p) | 0;
      if (owner[p] === -1) owner[p] = i;
      else union(owner[p], i);
    }
  }
  return comps === 1;
};
