var minCost = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const total = m * n;
  const dist = new Int32Array(total);
  dist.fill(1e9);

  let cap = 16;
  while (cap < total * 4) cap <<= 1;
  const mask = cap - 1;
  const dq = new Int32Array(cap);
  let head = 0;
  let tail = 0;

  dist[0] = 0;
  dq[tail] = 0;
  tail = (tail + 1) & mask;

  const dr = [0, 0, 0, 1, -1];
  const dc = [0, 1, -1, 0, 0];

  while (head !== tail) {
    const idx = dq[head];
    head = (head + 1) & mask;
    const r = Math.floor(idx / n);
    const c = idx % n;
    const d = dist[idx];
    const dir = grid[r][c];

    for (let k = 1; k <= 4; k++) {
      const nr = r + dr[k];
      const nc = c + dc[k];
      if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
      const nidx = nr * n + nc;
      const w = k === dir ? 0 : 1;
      const nd = d + w;
      if (nd < dist[nidx]) {
        dist[nidx] = nd;
        if (w === 0) {
          head = (head - 1) & mask;
          dq[head] = nidx;
        } else {
          dq[tail] = nidx;
          tail = (tail + 1) & mask;
        }
      }
    }
  }

  return dist[total - 1];
};
