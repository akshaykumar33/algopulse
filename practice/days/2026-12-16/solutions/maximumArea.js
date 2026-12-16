'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const m = nextInt();
  const h = new Int32Array(m);
  const st = new Int32Array(m + 1);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const v = nextInt();
      h[j] = v === 1 ? h[j] + 1 : 0;
    }
    let top = 0;
    for (let j = 0; j <= m; j++) {
      const cur = j === m ? 0 : h[j];
      while (top > 0 && h[st[top - 1]] >= cur) {
        const height = h[st[--top]];
        const width = top === 0 ? j : j - st[top - 1] - 1;
        const area = height * width;
        if (area > ans) ans = area;
      }
      st[top++] = j;
    }
  }
  console.log(ans);
}

solve();
