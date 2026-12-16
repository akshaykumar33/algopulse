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
    const on = new Uint8Array(n + 1);
    for (let k = 1; k <= n; k++) {
      for (let j = k; j <= n; j += k) on[j] ^= 1;
      if (on[k] === 1 && k + 1 <= n) on[k + 1] ^= 1;
    }
    let cnt = 0;
    for (let i = 1; i <= n; i++) cnt += on[i];
    out.push(cnt);
  }
  console.log(out.join('\n'));
}

solve();
