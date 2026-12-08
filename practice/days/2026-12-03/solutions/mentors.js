const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);
  const r = new Int32Array(n);
  const idx = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    r[i] = parseInt(tokens[ptr++], 10);
    idx[i] = i;
  }
  idx.sort((a, b) => r[a] - r[b]);

  const ans = new Int32Array(n);
  let smaller = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0 && r[idx[i]] > r[idx[i - 1]]) smaller = i;
    ans[idx[i]] = smaller;
  }

  for (let i = 0; i < k; i++) {
    const u = parseInt(tokens[ptr++], 10) - 1;
    const v = parseInt(tokens[ptr++], 10) - 1;
    if (r[u] > r[v]) ans[u]--;
    else if (r[v] > r[u]) ans[v]--;
  }

  console.log(ans.join(' '));
}

solve();
