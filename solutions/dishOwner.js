const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const s = new Int32Array(n + 1);
    const parent = new Int32Array(n + 1);
    const rank = new Int32Array(n + 1);
    const owner = new Int32Array(n + 1);
    const best = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      s[i] = parseInt(tokens[ptr++], 10);
      parent[i] = i;
      owner[i] = i;
      best[i] = s[i];
    }
    const find = (x) => {
      let r = x;
      while (parent[r] !== r) r = parent[r];
      while (parent[x] !== r) {
        const nxt = parent[x];
        parent[x] = r;
        x = nxt;
      }
      return r;
    };
    const q = parseInt(tokens[ptr++], 10);
    for (let i = 0; i < q; i++) {
      const type = parseInt(tokens[ptr++], 10);
      if (type === 0) {
        const x = parseInt(tokens[ptr++], 10);
        const y = parseInt(tokens[ptr++], 10);
        const rx = find(x);
        const ry = find(y);
        if (rx === ry) {
          out.push('Invalid query!');
        } else if (best[rx] !== best[ry]) {
          const winOwner = best[rx] > best[ry] ? owner[rx] : owner[ry];
          const winScore = best[rx] > best[ry] ? best[rx] : best[ry];
          let p = rx;
          let c = ry;
          if (rank[p] < rank[c]) {
            p = ry;
            c = rx;
          }
          parent[c] = p;
          if (rank[p] === rank[c]) rank[p]++;
          owner[p] = winOwner;
          best[p] = winScore;
        }
      } else {
        const x = parseInt(tokens[ptr++], 10);
        out.push(owner[find(x)]);
      }
    }
  }
  console.log(out.join('\n'));
}

solve();
