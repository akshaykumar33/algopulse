var minTimeToReach = function(moveTime) {
  const n = moveTime.length;
  const m = moveTime[0].length;
  const total = n * m;
  const dist = new Float64Array(total);
  dist.fill(Infinity);
  dist[0] = 0;

  const heapD = [];
  const heapI = [];

  const push = (d, idx) => {
    let i = heapD.length;
    heapD.push(d);
    heapI.push(idx);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heapD[p] <= d) break;
      heapD[i] = heapD[p];
      heapI[i] = heapI[p];
      i = p;
    }
    heapD[i] = d;
    heapI[i] = idx;
  };

  push(0, 0);
  const target = total - 1;
  const dirs = [-1, 0, 1, 0, -1];

  while (heapD.length > 0) {
    const d = heapD[0];
    const idx = heapI[0];
    const lastD = heapD.pop();
    const lastI = heapI.pop();
    if (heapD.length > 0) {
      let i = 0;
      const len = heapD.length;
      while (true) {
        const l = (i << 1) + 1;
        if (l >= len) break;
        const r = l + 1;
        const best = r < len && heapD[r] < heapD[l] ? r : l;
        if (lastD <= heapD[best]) break;
        heapD[i] = heapD[best];
        heapI[i] = heapI[best];
        i = best;
      }
      heapD[i] = lastD;
      heapI[i] = lastI;
    }

    if (d > dist[idx]) continue;
    if (idx === target) return d;

    const r = (idx / m) | 0;
    const c = idx - r * m;
    const cost = 1 + ((r + c) & 1);

    for (let k = 0; k < 4; k++) {
      const nr = r + dirs[k];
      const nc = c + dirs[k + 1];
      if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
      const nidx = nr * m + nc;
      const mt = moveTime[nr][nc];
      const nd = (d > mt ? d : mt) + cost;
      if (nd < dist[nidx]) {
        dist[nidx] = nd;
        push(nd, nidx);
      }
    }
  }
  return -1;
};
