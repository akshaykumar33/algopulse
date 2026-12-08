'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const s = tokens[ptr++];
    const p = tokens[ptr++];
    const rem = new Int32Array(26);
    for (let i = 0; i < p.length; i++) rem[p.charCodeAt(i) - 97]++;
    let ok = true;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i) - 97;
      if (--rem[c] < 0) {
        ok = false;
        break;
      }
    }
    if (!ok) {
      out.push('Impossible');
      continue;
    }
    const chars = [];
    for (let i = 0; i < s.length; i++) {
      const lim = s.charCodeAt(i) - 97;
      for (let c = 0; c < lim; c++) {
        while (rem[c] > 0) {
          chars.push(String.fromCharCode(97 + c));
          rem[c]--;
        }
      }
      chars.push(s[i]);
    }
    for (let c = 0; c < 26; c++) {
      while (rem[c] > 0) {
        chars.push(String.fromCharCode(97 + c));
        rem[c]--;
      }
    }
    out.push(chars.join(''));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
