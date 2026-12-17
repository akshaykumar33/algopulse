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
    const q = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    const pref = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      const v = s[i] === '+' ? 1 : -1;
      pref[i + 1] = pref[i] + (i % 2 === 0 ? v : -v);
    }
    for (let i = 0; i < q; i++) {
      const l = parseInt(tokens[ptr++], 10);
      const r = parseInt(tokens[ptr++], 10);
      const sum = pref[r] - pref[l - 1];
      if (sum === 0) out.push(0);
      else if ((r - l + 1) % 2 === 1) out.push(1);
      else out.push(2);
    }
  }
  console.log(out.join('\n'));
}
solve();
