'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    const s = data[idx++];
    const r = data[idx++];
    let d1 = 0;
    let d2 = 0;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) !== r.charCodeAt(i)) d1++;
      if (s.charCodeAt(i) !== r.charCodeAt(n - 1 - i)) d2++;
    }
    let c1;
    if (d1 === 0) c1 = 0;
    else if (d1 % 2 === 1) c1 = 2 * d1 - 1;
    else c1 = 2 * d1;
    let c2;
    if (d2 === 0) c2 = 2;
    else if (d2 % 2 === 0) c2 = 2 * d2 - 1;
    else c2 = 2 * d2;
    out.push(c1 < c2 ? c1 : c2);
  }
  console.log(out.join('\n'));
}

solve();
