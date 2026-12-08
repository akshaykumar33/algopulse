const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const deg = new Int32Array(n + 1);
  const p = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) p[i] = i;
  function find(x) {
    while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
  }
  let comps = n;
  for (let i = 0; i < m; i++) {
    const u = +data[ptr++];
    const v = +data[ptr++];
    deg[u]++;
    deg[v]++;
    const ru = find(u);
    const rv = find(v);
    if (ru !== rv) { p[ru] = rv; comps--; }
  }
  let hasIso = false;
  let maxDeg = 0;
  for (let i = 1; i <= n; i++) {
    if (deg[i] === 0) hasIso = true;
    if (deg[i] > maxDeg) maxDeg = deg[i];
  }
  if (hasIso) out.push('Brain Melt');
  else if (comps === 1 && m === n - 1 && maxDeg === n - 1) out.push('2');
  else out.push('Many');
}
console.log(out.join('\n'));
