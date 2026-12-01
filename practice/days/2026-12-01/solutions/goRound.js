'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const n = +s[ptr++];
  const m = +s[ptr++];
  const has = new Uint8Array(n);
  for (let i = 0; i < m; i++) {
    has[+s[ptr++] - 1] = 1;
  }
  let best = n;
  for (let x = 1; x <= n; x++) {
    let cur = 0;
    let cnt = 0;
    let step = 0;
    while (step < best) {
      step++;
      if (has[cur]) {
        cnt++;
        if (cnt === m) {
          best = step;
          break;
        }
      }
      cur = (cur + x) % n;
      if (cur === 0) break;
    }
  }
  process.stdout.write(best + '\n');
}

solve();
