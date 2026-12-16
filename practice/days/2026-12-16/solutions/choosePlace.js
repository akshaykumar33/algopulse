'use strict';

const fs = require('fs');

function solve() {
  const lines = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/);
  if (lines.length < 6) return;
  let best = -1, br = 0, bc = 0;
  for (let r = 0; r < 6; r++) {
    const s = lines[r].trim();
    const rowScore = 3 - Math.floor(r / 2);
    for (let c = 0; c < 8; c++) {
      if (s[c] === '.') {
        const sc = rowScore + (c >= 3 && c <= 4 ? 1 : 0);
        if (sc > best) {
          best = sc;
          br = r;
          bc = c;
        }
      }
    }
  }
  const out = lines.slice(0, 6).map((l, r) => {
    const s = l.trim();
    if (r !== br) return s;
    return s.slice(0, bc) + 'P' + s.slice(bc + 1);
  });
  console.log(out.join('\n'));
}

solve();
