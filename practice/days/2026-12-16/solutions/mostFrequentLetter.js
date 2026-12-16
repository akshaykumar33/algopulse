'use strict';

const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').toLowerCase();
  const cnt = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    if (c >= 0 && c < 26) cnt[c]++;
  }
  let best = 0;
  for (let i = 1; i < 26; i++) {
    if (cnt[i] > cnt[best]) best = i;
  }
  console.log(String.fromCharCode(97 + best));
}

solve();
