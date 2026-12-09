const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const g = new Array(n);
    for (let i = 0; i < n; i++) g[i] = tokens[ptr++];
    let ok = true;
    for (let i = 0; i < n - 1 && ok; i++) {
      const r0 = g[i];
      const r1 = g[i + 1];
      for (let j = 0; j < m - 1; j++) {
        const cnt =
          (r0.charCodeAt(j) - 48) +
          (r0.charCodeAt(j + 1) - 48) +
          (r1.charCodeAt(j) - 48) +
          (r1.charCodeAt(j + 1) - 48);
        if (cnt === 3) {
          ok = false;
          break;
        }
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
