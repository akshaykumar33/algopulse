const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const perms = [
    [0, 1, 2], [0, 2, 1],
    [1, 0, 2], [1, 2, 0],
    [2, 0, 1], [2, 1, 0],
  ];
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const v = [new Float64Array(n), new Float64Array(n), new Float64Array(n)];
    let tot = 0;
    for (let k = 0; k < 3; k++) {
      for (let i = 0; i < n; i++) {
        const val = parseInt(toks[ptr++], 10);
        v[k][i] = val;
        if (k === 0) tot += val;
      }
    }
    const need = Math.floor((tot + 2) / 3);
    let ans = null;
    for (let pi = 0; pi < 6; pi++) {
      const p = perms[pi];
      let idx = 0;
      let s0 = 0;
      const l0 = idx + 1;
      while (idx < n && s0 < need) s0 += v[p[0]][idx++];
      const r0 = idx;
      let s1 = 0;
      const l1 = idx + 1;
      while (idx < n && s1 < need) s1 += v[p[1]][idx++];
      const r1 = idx;
      let s2 = 0;
      const l2 = idx + 1;
      while (idx < n) s2 += v[p[2]][idx++];
      const r2 = n;
      if (s0 >= need && s1 >= need && s2 >= need) {
        const segs = [null, null, null];
        segs[p[0]] = l0 + ' ' + r0;
        segs[p[1]] = l1 + ' ' + r1;
        segs[p[2]] = l2 + ' ' + r2;
        ans = segs.join(' ');
        break;
      }
    }
    out.push(ans === null ? '-1' : ans);
  }
  console.log(out.join('\n'));
}

solve();
