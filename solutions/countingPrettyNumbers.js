'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const l = parseInt(tokens[ptr++], 10);
    const r = parseInt(tokens[ptr++], 10);
    let cnt = 0;
    for (let x = l; x <= r; x++) {
      const d = x % 10;
      if (d === 2 || d === 3 || d === 9) cnt++;
    }
    out.push(cnt);
  }
  console.log(out.join('\n'));
}

solve();
