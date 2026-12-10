const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextTok() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    const start = ptr;
    while (ptr < len && raw.charCodeAt(ptr) > 32) ptr++;
    return raw.slice(start, ptr);
  }

  const t = parseInt(nextTok(), 10);
  const out = [];
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(nextTok(), 10);
    const m = parseInt(nextTok(), 10);
    const grid = new Uint8Array(n * m);
    let totalG = 0;
    for (let r = 0; r < n; r++) {
      const row = nextTok();
      for (let c = 0; c < m; c++) {
        const ch = row.charCodeAt(c);
        grid[r * m + c] = ch;
        if (ch === 71) totalG++;
      }
    }

    if (totalG === 0) {
      out.push('Yes');
      continue;
    }

    let ok = true;
    for (let r = 0; r < n && ok; r++) {
      for (let c = 0; c < m && ok; c++) {
        if (grid[r * m + c] === 66) {
          for (let d = 0; d < 4; d++) {
            const nr = r + dr[d];
            const nc = c + dc[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < m) {
              const idx = nr * m + nc;
              if (grid[idx] === 71) {
                ok = false;
                break;
              }
              if (grid[idx] === 46) grid[idx] = 35;
            }
          }
        }
      }
    }

    if (!ok || grid[n * m - 1] === 35) {
      out.push('No');
      continue;
    }

    const vis = new Uint8Array(n * m);
    const q = new Int32Array(n * m);
    let head = 0;
    let tail = 0;
    const start = n * m - 1;
    vis[start] = 1;
    q[tail++] = start;
    let reachedG = 0;

    while (head < tail) {
      const u = q[head++];
      if (grid[u] === 71) reachedG++;
      const r = (u / m) | 0;
      const c = u - r * m;
      for (let d = 0; d < 4; d++) {
        const nr = r + dr[d];
        const nc = c + dc[d];
        if (nr >= 0 && nr < n && nc >= 0 && nc < m) {
          const v = nr * m + nc;
          if (!vis[v] && grid[v] !== 35) {
            vis[v] = 1;
            q[tail++] = v;
          }
        }
      }
    }

    out.push(reachedG === totalG ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}

solve();
