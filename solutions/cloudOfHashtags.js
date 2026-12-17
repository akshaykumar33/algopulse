'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const s = new Array(n);
  const len = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    s[i] = tokens[ptr++];
    len[i] = s[i].length;
  }
  for (let i = n - 2; i >= 0; i--) {
    const a = s[i];
    const b = s[i + 1];
    const lim = Math.min(len[i], len[i + 1]);
    let diff = -1;
    for (let k = 0; k < lim; k++) {
      if (a.charCodeAt(k) !== b.charCodeAt(k)) {
        diff = k;
        break;
      }
    }
    if (diff !== -1) {
      if (a.charCodeAt(diff) > b.charCodeAt(diff)) len[i] = diff;
    } else {
      if (len[i] > len[i + 1]) len[i] = len[i + 1];
    }
  }
  const out = new Array(n);
  for (let i = 0; i < n; i++) out[i] = s[i].slice(0, len[i]);
  console.log(out.join('\n'));
}
solve();
