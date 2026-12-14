const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const p = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    p[i] = parseInt(tokens[ptr++], 10) - 1;
  }
  let ones = 0;
  for (let i = 0; i < n; i++) {
    ones += parseInt(tokens[ptr++], 10);
  }
  const vis = new Uint8Array(n);
  let cycles = 0;
  for (let i = 0; i < n; i++) {
    if (!vis[i]) {
      cycles++;
      let cur = i;
      while (!vis[cur]) {
        vis[cur] = 1;
        cur = p[cur];
      }
    }
  }
  const ans = (cycles > 1 ? cycles : 0) + (ones % 2 === 0 ? 1 : 0);
  console.log(ans);
}

solve();
