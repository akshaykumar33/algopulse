var maximumInvitations = function(favorite) {
  const n = favorite.length;
  const deg = new Int32Array(n);
  for (let i = 0; i < n; i++) deg[favorite[i]]++;
  const q = new Int32Array(n);
  let qh = 0, qt = 0;
  for (let i = 0; i < n; i++) if (deg[i] === 0) q[qt++] = i;
  const depth = new Int32Array(n);
  while (qh < qt) {
    const u = q[qh++];
    const v = favorite[u];
    if (depth[u] + 1 > depth[v]) depth[v] = depth[u] + 1;
    deg[v]--;
    if (deg[v] === 0) q[qt++] = v;
  }
  let maxCycle = 0;
  let pairSum = 0;
  for (let i = 0; i < n; i++) {
    if (deg[i] === 0) continue;
    let cur = i, len = 0;
    while (deg[cur] > 0) {
      deg[cur] = 0;
      cur = favorite[cur];
      len++;
    }
    if (len === 2) pairSum += 2 + depth[i] + depth[favorite[i]];
    else if (len > maxCycle) maxCycle = len;
  }
  return maxCycle > pairSum ? maxCycle : pairSum;
};
