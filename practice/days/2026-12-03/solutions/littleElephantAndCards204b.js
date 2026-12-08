const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const front = new Map();
  const total = new Map();
  for (let i = 0; i < n; i++) {
    const f = parseInt(toks[ptr++], 10);
    const b = parseInt(toks[ptr++], 10);
    front.set(f, (front.get(f) || 0) + 1);
    total.set(f, (total.get(f) || 0) + 1);
    if (b !== f) total.set(b, (total.get(b) || 0) + 1);
  }
  const need = (n + 1) >> 1;
  let ans = n + 1;
  for (const [c, tot] of total.entries()) {
    if (tot >= need) {
      const f = front.get(c) || 0;
      const moves = Math.max(0, need - f);
      if (moves < ans) ans = moves;
    }
  }
  console.log(ans <= n ? ans : -1);
}

solve();
