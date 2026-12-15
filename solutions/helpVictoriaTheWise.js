'use strict';

const fs = require('fs');

function genRotations() {
  const rx = p => [p[2], p[1], p[5], p[3], p[0], p[4]];
  const ry = p => [p[0], p[2], p[3], p[4], p[1], p[5]];
  const rots = [];
  const seen = new Set();
  const q = [[0, 1, 2, 3, 4, 5]];
  seen.add(q[0].join(','));
  for (let i = 0; i < q.length; i++) {
    const p = q[i];
    rots.push(p);
    for (const np of [rx(p), ry(p)]) {
      const k = np.join(',');
      if (!seen.has(k)) {
        seen.add(k);
        q.push(np);
      }
    }
  }
  return rots;
}

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (s.length < 6) return;
  const chars = s.slice(0, 6).split('').sort();
  const rots = genRotations();
  const cubes = new Set();
  const used = new Uint8Array(6);
  const cur = new Array(6);
  function dfs(pos) {
    if (pos === 6) {
      let best = '';
      for (let i = 0; i < 24; i++) {
        const r = rots[i];
        const cand = cur[r[0]] + cur[r[1]] + cur[r[2]] + cur[r[3]] + cur[r[4]] + cur[r[5]];
        if (best === '' || cand < best) best = cand;
      }
      cubes.add(best);
      return;
    }
    let last = '';
    for (let i = 0; i < 6; i++) {
      if (used[i] || chars[i] === last) continue;
      last = chars[i];
      used[i] = 1;
      cur[pos] = chars[i];
      dfs(pos + 1);
      used[i] = 0;
    }
  }
  dfs(0);
  console.log(cubes.size);
}

solve();
