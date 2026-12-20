const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const DR = [-2, -2, -1, -1, 1, 1, 2, 2];
const DC = [-1, 1, -2, 2, -2, 2, -1, 1];
const out = [];

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const m = Number(tokens[idx++]);
    const n = Number(tokens[idx++]);
    const grid = new Array(m);
    for (let r = 0; r < m; r++) grid[r] = tokens[idx++];

    const id = new Int32Array(m * n);
    id.fill(-1);
    let leftN = 0;
    let rightN = 0;
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c] === '#') continue;
        if (((r + c) & 1) === 0) id[r * n + c] = leftN++;
        else id[r * n + c] = rightN++;
      }
    }

    const adj = new Array(leftN);
    for (let i = 0; i < leftN; i++) adj[i] = [];
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        if (((r + c) & 1) !== 0) continue;
        const u = id[r * n + c];
        if (u === -1) continue;
        for (let k = 0; k < 8; k++) {
          const nr = r + DR[k];
          const nc = c + DC[k];
          if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
          const v = id[nr * n + nc];
          if (v !== -1) adj[u].push(v);
        }
      }
    }

    const pairU = new Int32Array(leftN);
    const pairV = new Int32Array(rightN);
    const dist = new Int32Array(leftN);
    const q = new Int32Array(leftN);
    pairU.fill(-1);
    pairV.fill(-1);

    const bfs = () => {
      let head = 0;
      let tail = 0;
      let found = false;
      for (let u = 0; u < leftN; u++) {
        if (pairU[u] === -1) {
          dist[u] = 0;
          q[tail++] = u;
        } else {
          dist[u] = -1;
        }
      }
      while (head < tail) {
        const u = q[head++];
        const list = adj[u];
        for (let i = 0; i < list.length; i++) {
          const v = list[i];
          const pu = pairV[v];
          if (pu === -1) {
            found = true;
          } else if (dist[pu] === -1) {
            dist[pu] = dist[u] + 1;
            q[tail++] = pu;
          }
        }
      }
      return found;
    };

    const dfs = (u) => {
      const list = adj[u];
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        const pu = pairV[v];
        if (pu === -1 || (dist[pu] === dist[u] + 1 && dfs(pu))) {
          pairU[u] = v;
          pairV[v] = u;
          return true;
        }
      }
      dist[u] = -1;
      return false;
    };

    let matching = 0;
    while (bfs()) {
      for (let u = 0; u < leftN; u++) {
        if (pairU[u] === -1 && dfs(u)) matching++;
      }
    }
    out.push(leftN + rightN - matching);
  }
}

solve();
console.log(out.join('\n'));
