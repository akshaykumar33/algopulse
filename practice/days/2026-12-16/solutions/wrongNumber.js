'use strict';

const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (!s) return;
  if (s.indexOf('0') !== -1) {
    console.log(-1);
    return;
  }
  const seen = new Set();
  for (let i = 0; i < s.length; i++) {
    if (seen.has(s[i])) {
      console.log(s[i]);
      return;
    }
    seen.add(s[i]);
  }
  console.log(-1);
}

solve();
