var maxDistance = function(grid) {
  const n = grid.length;
  const total = n * n;
  const dist = new Int32Array(total);
  dist.fill(-1);
  const q = new Int32Array(total);
  let head = 0;
  let tail = 0;
  for (let r = 0; r < n; r++) {
    const row = grid[r];
    for (let c = 0; c < n; c++) {
      if (row[c] === 1) {
        const idx = r * n + c;
        dist[idx] = 0;
        q[tail++] = idx;
      }
    }
  }
  if (tail === 0 || tail === total) return -1;
  let ans = 0;
  const dirs = [-1, 0, 1, 0, -1];
  while (head < tail) {
    const idx = q[head++];
    const r = (idx / n) | 0;
    const c = idx - r * n;
    const nd = dist[idx] + 1;
    for (let k = 0; k < 4; k++) {
      const nr = r + dirs[k];
      const nc = c + dirs[k + 1];
      if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
      const nidx = nr * n + nc;
      if (dist[nidx] === -1) {
        dist[nidx] = nd;
        q[tail++] = nidx;
        if (nd > ans) ans = nd;
      }
    }
  }
  return ans;
};
