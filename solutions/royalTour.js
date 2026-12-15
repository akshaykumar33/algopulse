const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function dist(x1, y1, x2, y2) {
  const dx = x1 > x2 ? x1 - x2 : x2 - x1;
  const dy = y1 > y2 ? y1 - y2 : y2 - y1;
  return dx > dy ? dx : dy;
}

function solve() {
  if (ptr >= tokens.length) return;
  const perms = [
    [0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,1,2],[0,3,2,1],
    [1,0,2,3],[1,0,3,2],[1,2,0,3],[1,2,3,0],[1,3,0,2],[1,3,2,0],
    [2,0,1,3],[2,0,3,1],[2,1,0,3],[2,1,3,0],[2,3,0,1],[2,3,1,0],
    [3,0,1,2],[3,0,2,1],[3,1,0,2],[3,1,2,0],[3,2,0,1],[3,2,1,0]
  ];
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const r = parseInt(tokens[ptr++], 10);
    const c = parseInt(tokens[ptr++], 10);
    const cx = [1, 1, n, n];
    const cy = [1, m, 1, m];
    let best = 1e18;
    for (let p = 0; p < 24; p++) {
      const pr = perms[p];
      let d = dist(r, c, cx[pr[0]], cy[pr[0]]);
      d += dist(cx[pr[0]], cy[pr[0]], cx[pr[1]], cy[pr[1]]);
      d += dist(cx[pr[1]], cy[pr[1]], cx[pr[2]], cy[pr[2]]);
      d += dist(cx[pr[2]], cy[pr[2]], cx[pr[3]], cy[pr[3]]);
      if (d < best) best = d;
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
