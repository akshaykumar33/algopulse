const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const deg = new Int32Array(n + 1);
  const eu = new Int32Array(m);
  const ev = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    const u = +data[ptr++];
    const v = +data[ptr++];
    eu[i] = u;
    ev[i] = v;
    deg[u]++;
    deg[v]++;
  }
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    if (deg[i] > ans) ans = deg[i];
  }
  if (ans < 3 && m >= 3) {
    const adj = new Array(n + 1);
    for (let i = 1; i <= n; i++) adj[i] = [];
    for (let i = 0; i < m; i++) {
      let u = eu[i];
      let v = ev[i];
      if (deg[u] > deg[v] || (deg[u] === deg[v] && u > v)) {
        const tmp = u; u = v; v = tmp;
      }
      adj[u].push(v);
    }
    const mark = new Int32Array(n + 1);
    let found = false;
    for (let u = 1; u <= n && !found; u++) {
      const au = adj[u];
      for (let i = 0; i < au.length; i++) mark[au[i]] = u;
      for (let i = 0; i < au.length && !found; i++) {
        const av = adj[au[i]];
        for (let j = 0; j < av.length; j++) {
          if (mark[av[j]] === u) {
            found = true;
            break;
          }
        }
      }
    }
    if (found) ans = 3;
  }
  out.push(ans);
}
console.log(out.join('\n'));
