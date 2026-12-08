'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(tokens[ptr++]);
    let sum = 0;
    let has2 = false;
    let has5 = false;
    for (let i = 0; i < n; i++) {
      const v = Number(tokens[ptr++]);
      sum += v;
      if (v === 2) has2 = true;
      if (v === 5) has5 = true;
    }
    out.push(!has2 && has5 && sum >= 4 * n ? 'Yes' : 'No');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
