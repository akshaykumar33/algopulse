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
    const grid = new Array(n);
    for (let i = 0; i < n; i++) grid[i] = tokens[ptr++];
    let d1 = new Uint8Array(n);
    let d2 = new Uint8Array(n);
    let ans = 0;
    for (let r = 0; r < n; r++) {
      const nd1 = new Uint8Array(n);
      const nd2 = new Uint8Array(n);
      let cur = 0;
      for (let c = 0; c < n; c++) {
        cur ^= d1[c] ^ d2[c];
        const bit = (grid[r].charCodeAt(c) - 48) ^ cur;
        if (bit === 1) {
          ans++;
          nd1[c > 0 ? c - 1 : 0] ^= 1;
          if (c + 2 < n) nd2[c + 2] ^= 1;
        }
        nd1[c > 0 ? c - 1 : 0] ^= d1[c];
        if (c + 1 < n) nd2[c + 1] ^= d2[c];
      }
      d1 = nd1;
      d2 = nd2;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();
