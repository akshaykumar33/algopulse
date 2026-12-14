const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    let ans = 0;
    for (let l = 0; l < n; l++) {
      let diff = 0;
      for (let r = l; r < n; r++) {
        diff += s.charCodeAt(r) === 45 ? 1 : -1;
        if (diff >= 0 && diff % 3 === 0) ans++;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
