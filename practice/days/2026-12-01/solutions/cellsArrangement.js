'use strict';

const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const t = parseInt(input[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(input[ptr++], 10);
    out.push('1 1');
    out.push('1 2');
    for (let i = 3; i <= n; i++) {
      out.push(`${i} ${i}`);
    }
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
