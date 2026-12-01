class Solution {
  numOfIslands(n, m, operators) {
    const parent = new Int32Array(n * m).fill(-1);
    const rank = new Uint8Array(n * m);
    function find(x) {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    }
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    const k = operators.length;
    const res = new Array(k);
    let islands = 0;
    for (let i = 0; i < k; i++) {
      const r = operators[i][0];
      const c = operators[i][1];
      const u = r * m + c;
      if (parent[u] !== -1) {
        res[i] = islands;
        continue;
      }
      parent[u] = u;
      islands++;
      let ru = u;
      for (let d = 0; d < 4; d++) {
        const nr = r + dr[d];
        const nc = c + dc[d];
        if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
        const v = nr * m + nc;
        if (parent[v] === -1) continue;
        let rv = find(v);
        if (ru !== rv) {
          if (rank[ru] < rank[rv]) {
            const tmp = ru;
            ru = rv;
            rv = tmp;
          }
          parent[rv] = ru;
          if (rank[ru] === rank[rv]) rank[ru]++;
          islands--;
        }
      }
      res[i] = islands;
    }
    return res;
  }
}

if (require.main === module) {
  const fs = require('fs');
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (s[0]) {
    let ptr = 0;
    const t = +s[ptr++];
    const sol = new Solution();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
      const n = +s[ptr++];
      const m = +s[ptr++];
      const k = +s[ptr++];
      const ops = [];
      for (let i = 0; i < k; i++) ops.push([+s[ptr++], +s[ptr++]]);
      out.push(sol.numOfIslands(n, m, ops).join(' '));
    }
    process.stdout.write(out.join('\n') + '\n');
  }
}

module.exports = Solution;
