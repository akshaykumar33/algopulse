var minValidStrings = function(words, target) {
  const n = target.length;
  let cap = 2048;
  let next = new Int32Array(cap * 26);
  let depth = new Int32Array(cap);
  let nodes = 1;
  const alloc = () => {
    if (nodes === cap) {
      const nc = cap * 2;
      const nn = new Int32Array(nc * 26);
      nn.set(next);
      next = nn;
      const nd = new Int32Array(nc);
      nd.set(depth);
      depth = nd;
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
        depth[v] = j + 1;
      }
      u = v;
    }
  }
  const fail = new Int32Array(nodes);
  const q = new Int32Array(nodes);
  let qh = 0, qt = 0;
  for (let c = 0; c < 26; c++) {
    const v = next[c];
    if (v !== 0) q[qt++] = v;
  }
  while (qh < qt) {
    const u = q[qh++];
    const fu = fail[u];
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
  const maxReach = new Int32Array(n);
  let u = 0;
  for (let i = 0; i < n; i++) {
    u = next[u * 26 + (target.charCodeAt(i) - 97)];
    if (u === 0) return -1;
    const start = i - depth[u] + 1;
    if (i + 1 > maxReach[start]) maxReach[start] = i + 1;
  }
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < n; i++) {
    if (maxReach[i] > farthest) farthest = maxReach[i];
    if (i === curEnd) {
      if (farthest <= i) return -1;
      jumps++;
      curEnd = farthest;
      if (curEnd >= n) return jumps;
    }
  }
  return jumps;
};
