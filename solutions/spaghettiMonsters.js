const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const m = parseInt(toks[ptr++], 10);
  const grid = new Array(n);
  const tot = n * m;
  const distD = new Int32Array(tot).fill(-1);
  const q = new Int32Array(tot);
  let head = 0;
  let tail = 0;
  let sr = 0, sc = 0, tr = 0, tc = 0;
  for (let r = 0; r < n; r++) {
    grid[r] = toks[ptr++];
    for (let c = 0; c < m; c++) {
      const ch = grid[r][c];
      if (ch === 'D') {
        const id = r * m + c;
        distD[id] = 0;
        q[tail++] = id;
      } else if (ch === '@') {
        sr = r; sc = c;
      } else if (ch === '$') {
        tr = r; tc = c;
      }
    }
  }
  while (head < tail) {
    const id = q[head++];
    const r = Math.floor(id / m);
    const c = id % m;
    const nd = distD[id] + 1;
    for (let dr = -1; dr <= 1; dr++) {
      const nr = r + dr;
      if (nr < 0 || nr >= n) continue;
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nc = c + dc;
        if (nc < 0 || nc >= m) continue;
        const nid = nr * m + nc;
        if (distD[nid] === -1) {
          distD[nid] = nd;
          q[tail++] = nid;
        }
      }
    }
  }
  const sId = sr * m + sc;
  const tId = tr * m + tc;
  const vis = new Int32Array(tot);
  let run = 0;
  const can = (k) => {
    if (distD[sId] < k || distD[tId] < k) return false;
    run++;
    let h = 0;
    let tl = 0;
    q[tl++] = sId;
    vis[sId] = run;
    while (h < tl) {
      const id = q[h++];
      if (id === tId) return true;
      const r = Math.floor(id / m);
      const c = id % m;
      for (let dr = -1; dr <= 1; dr++) {
        const nr = r + dr;
        if (nr < 0 || nr >= n) continue;
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nc = c + dc;
          if (nc < 0 || nc >= m) continue;
          const nid = nr * m + nc;
          if (vis[nid] !== run && distD[nid] >= k) {
            vis[nid] = run;
            q[tl++] = nid;
          }
        }
      }
    }
    return false;
  };
  let lo = 0;
  let hi = Math.min(distD[sId], distD[tId]);
  let ans = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (can(mid)) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  console.log(ans);
}

solve();
