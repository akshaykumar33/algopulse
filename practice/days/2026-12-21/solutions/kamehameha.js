const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const rowMap = new Map();
    const colMap = new Map();
    let rc = 0;
    let cc = 0;
    const us = new Int32Array(n);
    const vs = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const x = Number(input[ptr++]);
      const y = Number(input[ptr++]);
      let u = rowMap.get(x);
      if (u === undefined) {
        u = rc++;
        rowMap.set(x, u);
      }
      let v = colMap.get(y);
      if (v === undefined) {
        v = cc++;
        colMap.set(y, v);
      }
      us[i] = u;
      vs[i] = v;
    }
    const adj = Array.from({ length: rc }, () => []);
    for (let i = 0; i < n; i++) adj[us[i]].push(vs[i]);
    const matchR = new Int32Array(cc).fill(-1);
    const vis = new Int32Array(rc);
    let timer = 0;

    function dfs(u) {
      if (vis[u] === timer) return false;
      vis[u] = timer;
      const list = adj[u];
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        if (matchR[v] === -1 || dfs(matchR[v])) {
          matchR[v] = u;
          return true;
        }
      }
      return false;
    }

    let ans = 0;
    for (let u = 0; u < rc; u++) {
      timer++;
      if (dfs(u)) ans++;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
