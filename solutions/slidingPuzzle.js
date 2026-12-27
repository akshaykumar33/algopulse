var slidingPuzzle = function(board) {
  const target = '123450';
  const start = board[0].join('') + board[1].join('');
  if (start === target) return 0;

  const adj = [
    [1, 3],
    [0, 2, 4],
    [1, 5],
    [0, 4],
    [1, 3, 5],
    [2, 4]
  ];

  const vis = new Set([start]);
  const q = [start];
  const dist = [0];
  let head = 0;

  while (head < q.length) {
    const cur = q[head];
    const d = dist[head];
    head++;
    const z = cur.indexOf('0');
    const arr = cur.split('');
    for (const nz of adj[z]) {
      arr[z] = arr[nz];
      arr[nz] = '0';
      const nxt = arr.join('');
      if (nxt === target) return d + 1;
      if (!vis.has(nxt)) {
        vis.add(nxt);
        q.push(nxt);
        dist.push(d + 1);
      }
      arr[nz] = arr[z];
      arr[z] = '0';
    }
  }

  return -1;
};
