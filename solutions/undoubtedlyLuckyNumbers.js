const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (!raw) return;
  const n = parseInt(raw, 10);
  const seen = new Set();
  for (let x = 0; x <= 9; x++) {
    for (let y = x; y <= 9; y++) {
      const q = [];
      const vis = new Set();
      if (x > 0 && x <= n) {
        q.push(x);
        vis.add(x);
        seen.add(x);
      }
      if (y > 0 && y !== x && y <= n) {
        q.push(y);
        vis.add(y);
        seen.add(y);
      }
      for (let h = 0; h < q.length; h++) {
        const v = q[h];
        const a = v * 10 + x;
        if (a <= n && !vis.has(a)) {
          vis.add(a);
          seen.add(a);
          q.push(a);
        }
        if (y !== x) {
          const b = v * 10 + y;
          if (b <= n && !vis.has(b)) {
            vis.add(b);
            seen.add(b);
            q.push(b);
          }
        }
      }
    }
  }
  console.log(seen.size);
}

solve();
