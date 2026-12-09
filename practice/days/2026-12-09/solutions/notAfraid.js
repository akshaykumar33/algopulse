const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const pos = new Int32Array(n + 1);
  const neg = new Int32Array(n + 1);
  let doom = false;
  for (let g = 1; g <= m; g++) {
    const k = +data[ptr++];
    let safe = false;
    for (let i = 0; i < k; i++) {
      const v = +data[ptr++];
      if (v > 0) {
        pos[v] = g;
        if (neg[v] === g) safe = true;
      } else {
        const u = -v;
        neg[u] = g;
        if (pos[u] === g) safe = true;
      }
    }
    if (!safe) doom = true;
  }
  console.log(doom ? 'YES' : 'NO');
}

solve();
