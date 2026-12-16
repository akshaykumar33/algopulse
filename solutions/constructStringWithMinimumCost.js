var minimumCost = function(target, words, costs) {
  const n = target.length;
  let cap = 2048;
  let next = new Int32Array(cap * 26);
  let minCost = new Int32Array(cap).fill(1e9);
  let wordLen = new Int32Array(cap);
  let nodes = 1;
  const alloc = () => {
    if (nodes === cap) {
      const nc = cap * 2;
      const nn = new Int32Array(nc * 26);
      nn.set(next);
      next = nn;
      const mc = new Int32Array(nc).fill(1e9);
      mc.set(minCost);
      minCost = mc;
      const wl = new Int32Array(nc);
      wl.set(wordLen);
      wordLen = wl;
      cap = nc;
    }
    return nodes++;
  };
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    let u = 0;
    for (let j = 0; j < w.length; j++) {
      const c = w.charCodeAt(j) - 97;
      let v = next[u * 26 + c];
      if (v === 0) {
        v = alloc();
        next[u * 26 + c] = v;
      }
      u = v;
    }
    if (costs[i] < minCost[u]) {
      minCost[u] = costs[i];
      wordLen[u] = w.length;
    }
  }
  const fail = new Int32Array(nodes);
  const dict = new Int32Array(nodes);
  const q = new Int32Array(nodes);
  let qh = 0, qt = 0;
  for (let c = 0; c < 26; c++) {
    const v = next[c];
    if (v !== 0) q[qt++] = v;
  }
  while (qh < qt) {
    const u = q[qh++];
    const fu = fail[u];
    dict[u] = minCost[fu] < 1e9 ? fu : dict[fu];
    for (let c = 0; c < 26; c++) {
      const v = next[u * 26 + c];
      if (v !== 0) {
        fail[v] = next[fu * 26 + c];
        q[qt++] = v;
      } else {
        next[u * 26 + c] = next[fu * 26 + c];
      }
    }
  }
  const dp = new Int32Array(n + 1).fill(1e9);
  dp[0] = 0;
  let u = 0;
  for (let i = 0; i < n; i++) {
    u = next[u * 26 + (target.charCodeAt(i) - 97)];
    let cur = minCost[u] < 1e9 ? u : dict[u];
    while (cur !== 0) {
      const prev = dp[i + 1 - wordLen[cur]];
      if (prev + minCost[cur] < dp[i + 1]) dp[i + 1] = prev + minCost[cur];
      cur = dict[cur];
    }
  }
  return dp[n] >= 1e9 ? -1 : dp[n];
};
