'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 4 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const m = parseInt(tokens[1], 10);
  const a = tokens[2];
  const b = tokens[3];
  let prev = new Int32Array(m + 1);
  let cur = new Int32Array(m + 1);
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    const ch = a[i - 1];
    for (let j = 1; j <= m; j++) {
      let v = 0;
      if (ch === b[j - 1]) {
        v = prev[j - 1] + 2;
      } else {
        const v1 = prev[j] - 1;
        const v2 = cur[j - 1] - 1;
        v = v1 > v2 ? v1 : v2;
        if (v < 0) v = 0;
      }
      cur[j] = v;
      if (v > ans) ans = v;
    }
    const tmp = prev; prev = cur; cur = tmp;
  }
  console.log(ans);
}

solve();
