'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    let o = 0, e = 0;
    for (let i = 0; i < n; i++) {
      if (parseInt(tokens[ptr++], 10) % 2 === 1) o++;
      else e++;
    }
    const mn = o < e ? o : e;
    out.push(2 * mn + (o !== e ? 1 : 0));
  }
  console.log(out.join('\n'));
}

solve();
