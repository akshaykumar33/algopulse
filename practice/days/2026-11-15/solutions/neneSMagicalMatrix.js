'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  const t = +s[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +s[ptr++];
    let sum = 0;
    for (let k = 1; k <= n; k++) sum += k * (2 * k - 1);
    const perm = new Array(n);
    for (let j = 0; j < n; j++) perm[j] = j + 1;
    const permStr = perm.join(' ');
    out.push(sum + ' ' + (2 * n));
    for (let i = n; i >= 1; i--) {
      out.push('1 ' + i + ' ' + permStr);
      out.push('2 ' + i + ' ' + permStr);
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
