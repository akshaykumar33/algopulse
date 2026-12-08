const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const sx = parseInt(toks[ptr++], 10);
  const sy = parseInt(toks[ptr++], 10);
  let r = 0, l = 0, u = 0, d = 0;
  for (let i = 0; i < n; i++) {
    const x = parseInt(toks[ptr++], 10);
    const y = parseInt(toks[ptr++], 10);
    if (x > sx) r++;
    if (x < sx) l++;
    if (y > sy) u++;
    if (y < sy) d++;
  }
  const cands = [
    [r, sx + 1, sy],
    [l, sx - 1, sy],
    [u, sx, sy + 1],
    [d, sx, sy - 1],
  ];
  let best = cands[0];
  for (let i = 1; i < 4; i++) {
    const cx = cands[i][1];
    const cy = cands[i][2];
    if (cx < 0 || cx > 1e9 || cy < 0 || cy > 1e9) continue;
    if (cands[i][0] > best[0] || best[1] < 0 || best[1] > 1e9 || best[2] < 0 || best[2] > 1e9) {
      best = cands[i];
    }
  }
  console.log(best[0] + '\n' + best[1] + ' ' + best[2]);
}

solve();
