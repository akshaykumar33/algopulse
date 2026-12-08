const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const f = parseInt(toks[ptr++], 10);
    const segs = new Array(n);
    for (let i = 0; i < n; i++) {
      const s = parseInt(toks[ptr++], 10);
      const e = parseInt(toks[ptr++], 10);
      segs[i] = [s, e];
    }
    segs.sort((a, b) => a[0] - b[0]);
    let covered = 0;
    let curL = -1, curR = -1;
    for (let i = 0; i < n; i++) {
      const l = segs[i][0];
      const r = segs[i][1];
      if (l > curR) {
        if (curR > curL) covered += curR - curL;
        curL = l;
        curR = r;
      } else if (r > curR) {
        curR = r;
      }
    }
    if (curR > curL) covered += curR - curL;
    out.push(f - covered >= k ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
