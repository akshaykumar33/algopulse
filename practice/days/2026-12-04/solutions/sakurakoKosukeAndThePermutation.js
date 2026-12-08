const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const p = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) p[i] = parseInt(toks[ptr++], 10);
    const vis = new Uint8Array(n + 1);
    let ans = 0;
    for (let i = 1; i <= n; i++) {
      if (vis[i]) continue;
      let cur = i;
      let len = 0;
      while (!vis[cur]) {
        vis[cur] = 1;
        cur = p[cur];
        len++;
      }
      ans += Math.floor((len - 1) / 2);
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
