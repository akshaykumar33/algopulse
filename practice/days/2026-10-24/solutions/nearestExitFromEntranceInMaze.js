var nearestExit = function(maze, entrance) {
  const m = maze.length;
  const n = maze[0].length;
  const er = entrance[0];
  const ec = entrance[1];
  const qr = new Int32Array(m * n);
  const qc = new Int32Array(m * n);
  const qd = new Int32Array(m * n);
  let head = 0;
  let tail = 0;
  qr[tail] = er;
  qc[tail] = ec;
  qd[tail] = 0;
  tail++;
  maze[er][ec] = '+';
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  while (head < tail) {
    const r = qr[head];
    const c = qc[head];
    const d = qd[head];
    head++;
    for (let k = 0; k < 4; k++) {
      const nr = r + dr[k];
      const nc = c + dc[k];
      if (nr < 0 || nr >= m || nc < 0 || nc >= n || maze[nr][nc] === '+') continue;
      if (nr === 0 || nr === m - 1 || nc === 0 || nc === n - 1) return d + 1;
      maze[nr][nc] = '+';
      qr[tail] = nr;
      qc[tail] = nc;
      qd[tail] = d + 1;
      tail++;
    }
  }
  return -1;
};
