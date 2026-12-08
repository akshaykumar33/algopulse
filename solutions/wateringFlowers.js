'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  const n = +s[ptr++];
  const x1 = +s[ptr++];
  const y1 = +s[ptr++];
  const x2 = +s[ptr++];
  const y2 = +s[ptr++];

  const d1 = new Array(n);
  const d2 = new Array(n);
  for (let i = 0; i < n; i++) {
    const x = +s[ptr++];
    const y = +s[ptr++];
    const dx1 = x - x1;
    const dy1 = y - y1;
    const dx2 = x - x2;
    const dy2 = y - y2;
    d1[i] = dx1 * dx1 + dy1 * dy1;
    d2[i] = dx2 * dx2 + dy2 * dy2;
  }

  let ans = Infinity;
  for (let i = -1; i < n; i++) {
    const r1 = i === -1 ? 0 : d1[i];
    let r2 = 0;
    for (let j = 0; j < n; j++) {
      if (d1[j] > r1 && d2[j] > r2) r2 = d2[j];
    }
    if (r1 + r2 < ans) ans = r1 + r2;
  }
  console.log(ans);
}

solve();
