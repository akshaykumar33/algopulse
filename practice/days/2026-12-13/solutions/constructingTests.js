const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const x = parseInt(tokens[ptr++], 10);
    if (x === 0) {
      out.push('1 1');
      continue;
    }
    let ans = '-1';
    for (let d = 1; d * d <= x; d++) {
      if (x % d !== 0) continue;
      const e = x / d;
      if (d < e && ((e - d) & 1) === 0) {
        const n = (d + e) / 2;
        const k = (e - d) / 2;
        const m = Math.floor(n / k);
        if (m >= 1 && m <= n && Math.floor(n / m) === k && n <= 1000000000) {
          ans = n + ' ' + m;
          break;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
