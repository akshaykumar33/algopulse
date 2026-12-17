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
    const cnt = new Int32Array(26);
    for (let i = 0; i < 2 * n + 1; i++) {
      const s = tokens[ptr++];
      for (let j = 0; j < s.length; j++) cnt[s.charCodeAt(j) - 97] ^= 1;
    }
    for (let c = 0; c < 26; c++) {
      if (cnt[c]) { out.push(String.fromCharCode(97 + c)); break; }
    }
  }
  console.log(out.join('\n'));
}
solve();
