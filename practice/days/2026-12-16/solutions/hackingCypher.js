'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 3 || tokens[0] === '') return;
  const s = tokens[0];
  const a = parseInt(tokens[1], 10);
  const b = parseInt(tokens[2], 10);
  const n = s.length;
  const pref = new Int32Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur = (cur * 10 + (s.charCodeAt(i) - 48)) % a;
    pref[i] = cur;
  }
  let suf = 0;
  let pow10 = 1 % b;
  for (let i = n - 1; i >= 1; i--) {
    suf = (suf + (s.charCodeAt(i) - 48) * pow10) % b;
    pow10 = (pow10 * 10) % b;
    if (s[i] !== '0' && suf === 0 && pref[i - 1] === 0) {
      console.log('YES\n' + s.slice(0, i) + '\n' + s.slice(i));
      return;
    }
  }
  console.log('NO');
}

solve();
