var findMaxPathScore = function(edges, online, k) {
  const n = online.length;
  const m = edges.length;
  const head = new Int32Array(n).fill(-1);
  const to = new Int32Array(m);
  const wt = new Float64Array(m);
  const nxt = new Int32Array(m);
  const indeg = new Int32Array(n);
  const costs = [];
  let ec = 0;
  for (let i = 0; i < m; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    const c = edges[i][2];
    if (!online[u] || !online[v]) continue;
    to[ec] = v;
    wt[ec] = c;
    nxt[ec] = head[u];
    head[u] = ec++;
    indeg[v]++;
    costs.push(c);
  }
  if (ec === 0) return -1;
  const order = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  for (let i = 0; i < n; i++) {
    if (online[i] && indeg[i] === 0) order[qt++] = i;
  }
  while (qh < qt) {
    const u = order[qh++];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (--indeg[v] === 0) order[qt++] = v;
    }
  }
  costs.sort((a, b) => a - b);
  let uniqLen = 1;
  for (let i = 1; i < costs.length; i++) {
    if (costs[i] !== costs[uniqLen - 1]) costs[uniqLen++] = costs[i];
  }
  const dist = new Float64Array(n);
  const INF = 1e18;
  const ok = (mid) => {
    dist.fill(INF);
    dist[0] = 0;
    for (let i = 0; i < qt; i++) {
      const u = order[i];
      const du = dist[u];
      if (du >= INF) continue;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        if (wt[e] < mid) continue;
        const v = to[e];
        const nd = du + wt[e];
        if (nd < dist[v]) dist[v] = nd;
      }
    }
    return dist[n - 1] <= k;
  };
  let lo = 0;
  let hi = uniqLen - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (ok(costs[mid])) {
      ans = costs[mid];
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
};
