'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const t1 = [], t2 = [];
  for (let i = 0; i < n; i++) {
    const ti = parseInt(tokens[ptr++], 10);
    const wi = parseInt(tokens[ptr++], 10);
    if (ti === 1) t1.push(wi);
    else t2.push(wi);
  }
  t1.sort((a, b) => b - a);
  t2.sort((a, b) => b - a);
  const p1 = new Int32Array(t1.length + 1);
  for (let i = 0; i < t1.length; i++) p1[i + 1] = p1[i] + t1[i];
  const p2 = new Int32Array(t2.length + 1);
  for (let i = 0; i < t2.length; i++) p2[i + 1] = p2[i] + t2[i];
  let ans = 1e9;
  for (let i = 0; i <= t1.length; i++) {
    for (let j = 0; j <= t2.length; j++) {
      const thick = i + 2 * j;
      const width = (p1[t1.length] - p1[i]) + (p2[t2.length] - p2[j]);
      if (width <= thick && thick < ans) ans = thick;
    }
  }
  console.log(ans);
}
solve();
