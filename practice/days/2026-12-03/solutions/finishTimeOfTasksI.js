var finishTime = function(n, edges, baseTime) {
  const ch = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) ch[edges[i][0]].push(edges[i][1]);
  const order = new Int32Array(n);
  let h = 0, t = 0;
  order[t++] = 0;
  while (h < t) {
    const u = order[h++];
    for (const v of ch[u]) order[t++] = v;
  }
  const f = new Float64Array(n);
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const c = ch[u];
    if (c.length === 0) {
      f[u] = baseTime[u];
      continue;
    }
    let earliest = f[c[0]], latest = f[c[0]];
    for (let i = 1; i < c.length; i++) {
      const val = f[c[i]];
      if (val < earliest) earliest = val;
      if (val > latest) latest = val;
    }
    f[u] = latest + (latest - earliest) + baseTime[u];
  }
  return f[0];
};
