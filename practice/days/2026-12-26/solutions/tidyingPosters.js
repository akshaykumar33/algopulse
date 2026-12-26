const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

const out = [];
const print = (v) => out.push(v);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const x0 = new Int32Array(n);
    const x1 = new Int32Array(n);
    const y0 = new Int32Array(n);
    const y1 = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      x0[i] = nextInt();
      x1[i] = nextInt();
      y0[i] = nextInt();
      y1[i] = nextInt();
    }
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (x0[i] < x0[j] && x1[j] < x1[i] && y0[j] < y0[i] && y1[i] < y1[j]) {
          adj[i].push(j);
        }
      }
    }
    const matchR = new Int32Array(n).fill(-1);
    const vis = new Int32Array(n);
    let stamp = 0;
    function dfs(u) {
      const list = adj[u];
      for (let k = 0; k < list.length; k++) {
        const v = list[k];
        if (vis[v] === stamp) continue;
        vis[v] = stamp;
        if (matchR[v] === -1 || dfs(matchR[v])) {
          matchR[v] = u;
          return true;
        }
      }
      return false;
    }
    let matched = 0;
    for (let i = 0; i < n; i++) {
      stamp++;
      if (dfs(i)) matched++;
    }
    print(n - matched);
  }
}

solve();
console.log(out.join('\n'));
