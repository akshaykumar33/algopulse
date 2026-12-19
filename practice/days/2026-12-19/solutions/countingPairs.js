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
    const x = Number(tokens[ptr++]);
    const y = Number(tokens[ptr++]);
    const a = new Float64Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      a[i] = Number(tokens[ptr++]);
      sum += a[i];
    }
    a.sort();
    const loS = sum - y;
    const hiS = sum - x;
    function countAtMost(limit) {
      let c = 0, r = n - 1;
      for (let l = 0; l < r; l++) {
        while (r > l && a[l] + a[r] > limit) r--;
        if (r > l) c += r - l;
      }
      return c;
    }
    out.push(countAtMost(hiS) - countAtMost(loS - 1));
  }
  console.log(out.join('\n'));
}
solve();

