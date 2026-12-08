const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[0], 10);
  const s = toks[1];
  const coords = [
    [3, 1],
    [0, 0], [0, 1], [0, 2],
    [1, 0], [1, 1], [1, 2],
    [2, 0], [2, 1], [2, 2],
  ];
  const valid = new Set(coords.map(([r, c]) => r + ',' + c));
  const f = s.charCodeAt(0) - 48;
  const deltas = [];
  for (let i = 0; i < n; i++) {
    const d = s.charCodeAt(i) - 48;
    deltas.push([coords[d][0] - coords[f][0], coords[d][1] - coords[f][1]]);
  }
  for (let cand = 0; cand <= 9; cand++) {
    if (cand === f) continue;
    let ok = true;
    for (let i = 0; i < n; i++) {
      const r = coords[cand][0] + deltas[i][0];
      const c = coords[cand][1] + deltas[i][1];
      if (!valid.has(r + ',' + c)) {
        ok = false;
        break;
      }
    }
    if (ok) {
      console.log('NO');
      return;
    }
  }
  console.log('YES');
}

solve();
