'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const N = 2 * n;
    const p1 = new Int32Array(n).fill(-1);
    const p2 = new Int32Array(n).fill(-1);
    const a = new Int32Array(N);
    for (let i = 0; i < N; i++) {
      const v = nextInt();
      a[i] = v;
      if (p1[v] === -1) p1[v] = i;
      else p2[v] = i;
    }
    const groups = new Map();
    for (let v = 0; v < n; v++) {
      const s = p1[v] + p2[v];
      if (!groups.has(s)) groups.set(s, []);
      groups.get(s).push(v);
    }
    const seen = new Uint8Array(n + 2);
    let ans = 1;
    for (const [s, list] of groups) {
      list.sort((x, y) => (p2[x] - p1[x]) - (p2[y] - p1[y]));
      let mex = 0;
      const touched = [];
      let expD = 0;
      if ((s & 1) === 0) {
        const c = s >> 1;
        seen[a[c]] = 1;
        touched.push(a[c]);
        while (seen[mex]) mex++;
        if (mex > ans) ans = mex;
        expD = 2;
      } else {
        expD = 1;
      }
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        const d = p2[v] - p1[v];
        if (d !== expD) break;
        seen[v] = 1;
        touched.push(v);
        while (seen[mex]) mex++;
        if (mex > ans) ans = mex;
        expD += 2;
      }
      for (let i = 0; i < touched.length; i++) seen[touched[i]] = 0;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

