'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    if (s[0] === '0') {
      out.push(-1);
      continue;
    }
    let ans = -1;
    for (let M = 1; M <= 4; M++) {
      let cur = new Set([0]);
      for (let i = 0; i < n; i++) {
        const nxt = new Set();
        const ch = s[i];
        for (const p of cur) {
          for (let d = -M; d <= M; d++) {
            if (d === 0) continue;
            const np = p + d;
            if (Math.abs(np) > 10) continue;
            if (ch === '+' && np > 0) nxt.add(np);
            else if (ch === '-' && np < 0) nxt.add(np);
            else if (ch === '0' && np === 0) nxt.add(np);
          }
        }
        cur = nxt;
        if (cur.size === 0) break;
      }
      if (cur.size > 0) {
        ans = M;
        break;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();
