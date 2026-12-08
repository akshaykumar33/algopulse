const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const m = parseInt(toks[ptr++], 10);
  const da = Array.from({ length: n + m }, () => []);
  const db = Array.from({ length: n + m }, () => []);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) da[i + j].push(parseInt(toks[ptr++], 10));
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) db[i + j].push(parseInt(toks[ptr++], 10));
  }
  for (let d = 0; d < n + m - 1; d++) {
    da[d].sort((a, b) => a - b);
    db[d].sort((a, b) => a - b);
    for (let i = 0; i < da[d].length; i++) {
      if (da[d][i] !== db[d][i]) {
        console.log('NO');
        return;
      }
    }
  }
  console.log('YES');
}

solve();
