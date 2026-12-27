var numSimilarGroups = function(strs) {
  const n = strs.length;
  const len = strs[0].length;
  const parent = new Int32Array(n);
  const rank = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  let groups = n;

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) return;
    if (rank[ra] < rank[rb]) parent[ra] = rb;
    else if (rank[ra] > rank[rb]) parent[rb] = ra;
    else {
      parent[rb] = ra;
      rank[ra]++;
    }
    groups--;
  };

  const isSimilar = (a, b) => {
    let diff = 0;
    for (let k = 0; k < len; k++) {
      if (a[k] !== b[k]) {
        diff++;
        if (diff > 2) return false;
      }
    }
    return true;
  };

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (find(i) !== find(j) && isSimilar(strs[i], strs[j])) {
        union(i, j);
      }
    }
  }

  return groups;
};
