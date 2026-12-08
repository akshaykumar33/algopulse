var maxScore = function(parent, op, score) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const order = new Int32Array(n);
  let h = 0, t = 0;
  order[t++] = 0;
  while (h < t) {
    const u = order[h++];
    for (const v of children[u]) order[t++] = v;
  }
  const best = new Float64Array(n);
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const ch = children[u];
    if (ch.length === 0) {
      best[u] = score[u];
      continue;
    }
    let sum = 0;
    let mnChild = Infinity;
    for (let i = 0; i < ch.length; i++) {
      const b = best[ch[i]];
      sum += b;
      if (b < mnChild) mnChild = b;
    }
    let add = sum - mnChild;
    if (op[u] === 0 && sum > add) add = sum;
    best[u] = score[u] + add;
  }
  return best[0];
};
