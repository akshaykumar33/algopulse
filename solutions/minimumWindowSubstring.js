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
    const m = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    const t = tokens[ptr++];
    if (m > n) { out.push('-1'); continue; }
    const need = new Int32Array(26);
    let req = 0;
    for (let i = 0; i < m; i++) {
      const c = t.charCodeAt(i) - 97;
      if (need[c] === 0) req++;
      need[c]++;
    }
    const win = new Int32Array(26);
    let formed = 0, l = 0, bestLen = 1e9, bestL = 0;
    for (let r = 0; r < n; r++) {
      const c = s.charCodeAt(r) - 97;
      win[c]++;
      if (need[c] > 0 && win[c] === need[c]) formed++;
      while (formed === req) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        const lc = s.charCodeAt(l++) - 97;
        win[lc]--;
        if (need[lc] > 0 && win[lc] < need[lc]) formed--;
      }
    }
    out.push(bestLen === 1e9 ? '-1' : s.slice(bestL, bestL + bestLen));
  }
  console.log(out.join('\n'));
}
solve();

