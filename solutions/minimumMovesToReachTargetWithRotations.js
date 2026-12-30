var minimumMoves = function(grid) {
  const n = grid.length;
  const total = n * n * 2;
  const dist = new Int32Array(total).fill(-1);
  const q = new Int32Array(total);
  let head = 0;
  let tail = 0;
  dist[0] = 0;
  q[tail++] = 0;
  const target = ((n - 1) * n + (n - 2)) * 2;
  while (head < tail) {
    const state = q[head++];
    if (state === target) return dist[state];
    const dir = state & 1;
    const cell = state >> 1;
    const r = (cell / n) | 0;
    const c = cell - r * n;
    const nd = dist[state] + 1;
    if (dir === 0) {
      if (c + 2 < n && grid[r][c + 2] === 0) {
        const ns = (r * n + c + 1) * 2;
        if (dist[ns] === -1) {
          dist[ns] = nd;
          q[tail++] = ns;
        }
      }
      if (r + 1 < n && grid[r + 1][c] === 0 && grid[r + 1][c + 1] === 0) {
        const ns1 = ((r + 1) * n + c) * 2;
        if (dist[ns1] === -1) {
          dist[ns1] = nd;
          q[tail++] = ns1;
        }
        const ns2 = (r * n + c) * 2 + 1;
        if (dist[ns2] === -1) {
          dist[ns2] = nd;
          q[tail++] = ns2;
        }
      }
    } else {
      if (r + 2 < n && grid[r + 2][c] === 0) {
        const ns = ((r + 1) * n + c) * 2 + 1;
        if (dist[ns] === -1) {
          dist[ns] = nd;
          q[tail++] = ns;
        }
      }
      if (c + 1 < n && grid[r][c + 1] === 0 && grid[r + 1][c + 1] === 0) {
        const ns1 = (r * n + c + 1) * 2 + 1;
        if (dist[ns1] === -1) {
          dist[ns1] = nd;
          q[tail++] = ns1;
        }
        const ns2 = (r * n + c) * 2;
        if (dist[ns2] === -1) {
          dist[ns2] = nd;
          q[tail++] = ns2;
        }
      }
    }
  }
  return -1;
};
