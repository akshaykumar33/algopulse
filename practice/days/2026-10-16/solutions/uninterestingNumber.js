'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const s = tokens[ptr++];
    let sum = 0;
    let c2 = 0;
    let c3 = 0;
    for (let i = 0; i < s.length; i++) {
      const d = s.charCodeAt(i) - 48;
      sum += d;
      if (d === 2 && c2 < 8) c2++;
      else if (d === 3 && c3 < 2) c3++;
    }
    const base = sum % 9;
    let ok = false;
    for (let i = 0; i <= c2 && !ok; i++) {
      for (let j = 0; j <= c3; j++) {
        if ((base + 2 * i + 6 * j) % 9 === 0) {
          ok = true;
          break;
        }
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
