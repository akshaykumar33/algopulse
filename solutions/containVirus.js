var containVirus = function(isInfected) {
  const m = isInfected.length;
  const n = isInfected[0].length;
  const dirs = [-1, 0, 1, 0, -1];
  let ans = 0;

  while (true) {
    const vis = new Uint8Array(m * n);
    const regions = [];
    const frontiers = [];
    const wallsList = [];

    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const start = r * n + c;
        if (isInfected[r][c] !== 1 || vis[start]) continue;

        const region = [start];
        const frontier = new Set();
        let walls = 0;
        vis[start] = 1;
        let head = 0;

        while (head < region.length) {
          const cur = region[head++];
          const cr = (cur / n) | 0;
          const cc = cur % n;
          for (let d = 0; d < 4; d++) {
            const nr = cr + dirs[d];
            const nc = cc + dirs[d + 1];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            const nxt = nr * n + nc;
            if (isInfected[nr][nc] === 0) {
              walls++;
              frontier.add(nxt);
            } else if (isInfected[nr][nc] === 1 && !vis[nxt]) {
              vis[nxt] = 1;
              region.push(nxt);
            }
          }
        }

        regions.push(region);
        frontiers.push(frontier);
        wallsList.push(walls);
      }
    }

    if (regions.length === 0) break;

    let best = 0;
    for (let i = 1; i < frontiers.length; i++) {
      if (frontiers[i].size > frontiers[best].size) {
        best = i;
      }
    }

    if (frontiers[best].size === 0) break;

    ans += wallsList[best];
    for (const id of regions[best]) {
      isInfected[(id / n) | 0][id % n] = -1;
    }

    for (let i = 0; i < frontiers.length; i++) {
      if (i === best) continue;
      for (const id of frontiers[i]) {
        isInfected[(id / n) | 0][id % n] = 1;
      }
    }
  }

  return ans;
};
