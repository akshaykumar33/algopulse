'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const s = tokens[ptr++];
    const n = s.length;
    const cnt = new Int32Array(26);
    for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;
    let maxC = 0;
    for (let c = 1; c < 26; c++) if (cnt[c] > cnt[maxC]) maxC = c;
    if (cnt[maxC] > ((n + 1) >> 1)) {
      out.push('-1');
      continue;
    }
    const res = new Array(n);
    let idx = 0;
    while (cnt[maxC] > 0) {
      res[idx] = String.fromCharCode(97 + maxC);
      idx += 2;
      cnt[maxC]--;
    }
    for (let c = 0; c < 26; c++) {
      while (cnt[c] > 0) {
        if (idx >= n) idx = 1;
        res[idx] = String.fromCharCode(97 + c);
        idx += 2;
        cnt[c]--;
      }
    }
    out.push(res.join(''));
  }
  console.log(out.join('\n'));
}
solve();

