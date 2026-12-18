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
    const s = tokens[ptr++];
    const maxSingle = new Int32Array(26);
    const pairs = Array.from({ length: 26 }, () => Array.from({ length: 26 }, () => []));
    let i = 0;
    let prevC = -1, prevLen = 0;
    while (i < n) {
      const c = s.charCodeAt(i) - 97;
      let j = i;
      while (j < n && s.charCodeAt(j) - 97 === c) j++;
      const len = j - i;
      if (len > maxSingle[c]) maxSingle[c] = len;
      if (prevC !== -1) pairs[prevC][c].push([prevLen, len]);
      prevC = c;
      prevLen = len;
      i = j;
    }
    let ans = 0;
    for (let c = 0; c < 26; c++) ans += maxSingle[c];
    for (let c1 = 0; c1 < 26; c1++) {
      for (let c2 = 0; c2 < 26; c2++) {
        const list = pairs[c1][c2];
        if (list.length === 0) continue;
        list.sort((a, b) => b[0] - a[0] || b[1] - a[1]);
        let maxY = 0;
        for (let k = 0; k < list.length; k++) {
          const [x, y] = list[k];
          if (y > maxY) {
            const nextX = k + 1 < list.length ? list[k + 1][0] : 0;
            ans += (x - nextX) * y;
            maxY = y;
          }
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

