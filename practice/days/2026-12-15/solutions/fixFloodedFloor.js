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
    const s0 = tokens[ptr++];
    const s1 = tokens[ptr++];
    let dp0 = 1, dp1 = 0, dp2 = 0, dp3 = 0;
    for (let i = 0; i < n; i++) {
      const blk = (s0[i] === '#' ? 1 : 0) | (s1[i] === '#' ? 2 : 0);
      let np0 = 0, np1 = 0, np2 = 0, np3 = 0;
      const cur = [dp0, dp1, dp2, dp3];
      for (let m = 0; m < 4; m++) {
        const w = cur[m];
        if (w === 0 || (m & blk) !== 0) continue;
        const emp = 3 ^ (m | blk);
        if (emp === 0) {
          np0 += w;
        } else if (emp === 1) {
          np1 += w;
        } else if (emp === 2) {
          np2 += w;
        } else {
          np0 += w;
          np3 += w;
        }
      }
      dp0 = np0 > 2 ? 2 : np0;
      dp1 = np1 > 2 ? 2 : np1;
      dp2 = np2 > 2 ? 2 : np2;
      dp3 = np3 > 2 ? 2 : np3;
    }
    if (dp0 === 0) out.push('None');
    else if (dp0 === 1) out.push('Unique');
    else out.push('Multiple');
  }
  console.log(out.join('\n'));
}

solve();
