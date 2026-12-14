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
    const first = s.charCodeAt(0);
    let split = -1;
    for (let i = 1; i < n; i++) {
      if (s.charCodeAt(i) !== first) {
        split = i;
        break;
      }
    }

    if (split === -1) {
      out.push(Math.floor((n + 2) / 3));
      continue;
    }

    let ans = 0;
    let run = 1;
    let prev = s.charCodeAt(split);
    for (let k = 1; k < n; k++) {
      const idx = (split + k) % n;
      const ch = s.charCodeAt(idx);
      if (ch === prev) {
        run++;
      } else {
        ans += Math.floor(run / 3);
        run = 1;
        prev = ch;
      }
    }
    ans += Math.floor(run / 3);
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
