var snakesAndLadders = function(board) {
  const n = board.length;
  const target = n * n;
  const vis = new Uint8Array(target + 1);
  const q = new Int32Array(target + 1);
  const dist = new Int32Array(target + 1);
  let head = 0;
  let tail = 0;
  q[tail] = 1;
  dist[1] = 0;
  vis[1] = 1;
  tail++;
  while (head < tail) {
    const cur = q[head++];
    if (cur === target) return dist[cur];
    const limit = Math.min(target, cur + 6);
    for (let nxt = cur + 1; nxt <= limit; nxt++) {
      const idx = nxt - 1;
      const rFromBottom = Math.floor(idx / n);
      const r = n - 1 - rFromBottom;
      let c = idx % n;
      if ((rFromBottom & 1) === 1) c = n - 1 - c;
      const dest = board[r][c] === -1 ? nxt : board[r][c];
      if (!vis[dest]) {
        vis[dest] = 1;
        dist[dest] = dist[cur] + 1;
        q[tail++] = dest;
      }
    }
  }
  return -1;
};
