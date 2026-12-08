const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const u = parseInt(toks[ptr++], 10);
    const v = parseInt(toks[ptr++], 10);
    adj[u].push(i);
    adj[v].push(i);
  }
  const ans = new Int32Array(n - 1).fill(-1);
  let cur = 0;
  for (let u = 1; u <= n; u++) {
    if (adj[u].length >= 3) {
      for (let j = 0; j < 3; j++) ans[adj[u][j]] = cur++;
      break;
    }
  }
  for (let i = 0; i < n - 1; i++) {
    if (ans[i] === -1) ans[i] = cur++;
  }
  console.log(ans.join('\n'));
}

solve();
