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
    let odds = 0, firstOdd = -1, lastOdd = -1;
    for (let i = 0; i < n; i++) {
      if (parseInt(tokens[ptr++], 10) % 2 === 1) {
        odds++;
        if (firstOdd === -1) firstOdd = i;
        lastOdd = i;
      }
    }
    if (odds % 2 === 0) out.push(n);
    else {
      const a = n - 1 - firstOdd;
      const b = lastOdd;
      out.push(a > b ? a : b);
    }
  }
  console.log(out.join('\n'));
}

solve();
