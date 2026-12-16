var minPushBox = function(grid) {
  const m = grid.length, n = grid[0].length;
  let sr = 0, sc = 0, br = 0, bc = 0, tr = 0, tc = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 'S') { sr = i; sc = j; }
      else if (grid[i][j] === 'B') { br = i; bc = j; }
      else if (grid[i][j] === 'T') { tr = i; tc = j; }
    }
  }
  const N = m * n;
  const dist = new Int32Array(N * N).fill(-1);
  const start = (br * n + bc) * N + (sr * n + sc);
  dist[start] = 0;
  const front = [start];
  const back = [];
  let bh = 0;
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  while (front.length > 0 || bh < back.length) {
    const u = front.length > 0 ? front.pop() : back[bh++];
    const d = dist[u];
    const bCell = Math.floor(u / N);
    const pCell = u % N;
    const bR = Math.floor(bCell / n), bC = bCell % n;
    const pR = Math.floor(pCell / n), pC = pCell % n;
    if (bR === tr && bC === tc) return d;
    for (let dir = 0; dir < 4; dir++) {
      const npr = pR + dr[dir], npc = pC + dc[dir];
      if (npr < 0 || npr >= m || npc < 0 || npc >= n || grid[npr][npc] === '#') continue;
      if (npr === bR && npc === bC) {
        const nbr = bR + dr[dir], nbc = bC + dc[dir];
        if (nbr < 0 || nbr >= m || nbc < 0 || nbc >= n || grid[nbr][nbc] === '#') continue;
        const v = (nbr * n + nbc) * N + (npr * n + npc);
        if (dist[v] === -1 || dist[v] > d + 1) {
          dist[v] = d + 1;
          back.push(v);
        }
      } else {
        const v = bCell * N + (npr * n + npc);
        if (dist[v] === -1 || dist[v] > d) {
          dist[v] = d;
          front.push(v);
        }
      }
    }
  }
  return -1;
};
