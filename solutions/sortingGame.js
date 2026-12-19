'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    let z = 0;
    for (let i = 0; i < n; i++) if (s[i] === '0') z++;
    const idx = [];
    for (let i = 0; i < z; i++) if (s[i] === '1') idx.push(i + 1);
    for (let i = z; i < n; i++) if (s[i] === '0') idx.push(i + 1);
    if (idx.length === 0) out.push('Bob');
    else out.push('Alice\n' + idx.length + '\n' + idx.join(' '));
  }
  console.log(out.join('\n'));
}
solve();

