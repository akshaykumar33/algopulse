const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const price = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) price[i] = +data[ptr++];
  const us = new Int32Array(m);
  const vs = new Int32Array(m);
  const deg = new Int32Array(n + 1);
  for (let i = 0; i < m; i++) {
    const u = +data[ptr++];
    const v = +data[ptr++];
    us[i] = u;
    vs[i] = v;
    deg[u]++;
    deg[v]++;
  }
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    const u = us[i];
    const v = vs[i];
    if (deg[u] < deg[v] || (deg[u] === deg[v] && u < v)) {
      adj[u].push(v);
    } else {
      adj[v].push(u);
    }
  }
  const mark = new Int32Array(n + 1);
  let ans = 1e9;
  for (let u = 1; u <= n; u++) {
    const listU = adj[u];
    for (let i = 0; i < listU.length; i++) mark[listU[i]] = u;
    for (let i = 0; i < listU.length; i++) {
      const v = listU[i];
      const listV = adj[v];
      for (let j = 0; j < listV.length; j++) {
        const w = listV[j];
        if (mark[w] === u) {
          const sum = price[u] + price[v] + price[w];
          if (sum < ans) ans = sum;
        }
      }
    }
  }
  console.log(ans === 1e9 ? -1 : ans);
}

solve();
