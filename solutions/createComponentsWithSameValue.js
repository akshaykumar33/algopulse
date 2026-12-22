var componentValue = function(nums, edges) {
  const n = nums.length;
  if (n === 1) return 0;
  let sum = 0;
  let maxV = 0;
  for (let i = 0; i < n; i++) {
    sum += nums[i];
    if (nums[i] > maxV) maxV = nums[i];
  }
  const head = new Int32Array(n).fill(-1);
  const to = new Int32Array(edges.length * 2);
  const nxt = new Int32Array(edges.length * 2);
  let ec = 0;
  const addEdge = (u, v) => {
    to[ec] = v;
    nxt[ec] = head[u];
    head[u] = ec++;
  };
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    addEdge(u, v);
    addEdge(v, u);
  }
  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let qt = 0;
  order[qt++] = 0;
  parent[0] = -2;
  for (let qh = 0; qh < qt; qh++) {
    const u = order[qh];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (parent[v] === -1) {
        parent[v] = u;
        order[qt++] = v;
      }
    }
  }
  const sub = new Int32Array(n);
  const ok = (target) => {
    for (let i = 0; i < n; i++) sub[i] = nums[i];
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      if (sub[u] > target) return false;
      if (sub[u] === target) sub[u] = 0;
      const p = parent[u];
      if (p >= 0) sub[p] += sub[u];
    }
    return sub[0] === 0;
  };
  const divs = [];
  for (let d = 1; d * d <= sum; d++) {
    if (sum % d === 0) {
      if (d >= maxV) divs.push(d);
      const q = sum / d;
      if (q !== d && q >= maxV) divs.push(q);
    }
  }
  divs.sort((a, b) => a - b);
  for (let i = 0; i < divs.length; i++) {
    const t = divs[i];
    if (ok(t)) return sum / t - 1;
  }
  return 0;
};
