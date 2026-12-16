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
    const s = tokens[ptr++];
    let q = 0;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === '?') q++;
      else sum = (sum + (s.charCodeAt(i) - 48)) % 9;
    }
    if (s[0] === '?') {
      out.push('1' + '0'.repeat(q - 1));
    } else {
      out.push('1'.repeat(q - 1) + (sum === 0 ? '2' : '1'));
    }
  }
  console.log(out.join('\n'));
}

solve();
