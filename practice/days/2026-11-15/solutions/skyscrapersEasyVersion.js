'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  const n = +s[ptr++];
  const m = new Array(n);
  for (let i = 0; i < n; i++) m[i] = +s[ptr++];

  let bestSum = -1;
  let bestP = 0;
  const cur = new Array(n);

  for (let p = 0; p < n; p++) {
    let sum = m[p];
    let h = m[p];
    for (let i = p - 1; i >= 0; i--) {
      if (m[i] < h) h = m[i];
      sum += h;
    }
    h = m[p];
    for (let i = p + 1; i < n; i++) {
      if (m[i] < h) h = m[i];
      sum += h;
    }
    if (sum > bestSum) {
      bestSum = sum;
      bestP = p;
    }
  }

  cur[bestP] = m[bestP];
  for (let i = bestP - 1; i >= 0; i--) cur[i] = Math.min(m[i], cur[i + 1]);
  for (let i = bestP + 1; i < n; i++) cur[i] = Math.min(m[i], cur[i - 1]);
  console.log(cur.join(' '));
}

solve();
