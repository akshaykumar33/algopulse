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
    const m = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const maxH = n * Math.floor(m / 2);
    if (n % 2 === 0) {
      out.push(k <= maxH && k % 2 === 0 ? 'YES' : 'NO');
    } else {
      const minH = m / 2;
      out.push(k >= minH && k <= maxH && (k - minH) % 2 === 0 ? 'YES' : 'NO');
    }
  }
  console.log(out.join('\n'));
}

solve();
