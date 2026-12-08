var resultsArray = function(queries, k) {
  const n = queries.length;
  const ans = new Array(n);
  const h = [];
  const push = (v) => {
    h.push(v);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (h[p] >= h[i]) break;
      const t = h[p]; h[p] = h[i]; h[i] = t;
      i = p;
    }
  };
  const pop = () => {
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      const m = h.length;
      while (true) {
        let b = i;
        const l = (i << 1) + 1;
        const r = l + 1;
        if (l < m && h[l] > h[b]) b = l;
        if (r < m && h[r] > h[b]) b = r;
        if (b === i) break;
        const t = h[i]; h[i] = h[b]; h[b] = t;
        i = b;
      }
    }
    return top;
  };
  for (let i = 0; i < n; i++) {
    const d = Math.abs(queries[i][0]) + Math.abs(queries[i][1]);
    if (h.length < k) push(d);
    else if (d < h[0]) {
      pop();
      push(d);
    }
    ans[i] = h.length < k ? -1 : h[0];
  }
  return ans;
};
