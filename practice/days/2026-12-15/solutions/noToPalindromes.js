'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 3 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const p = parseInt(tokens[1], 10);
  const s = tokens[2];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = s.charCodeAt(i) - 97;
  for (let i = n - 1; i >= 0; i--) {
    for (let c = a[i] + 1; c < p; c++) {
      if (i >= 1 && c === a[i - 1]) continue;
      if (i >= 2 && c === a[i - 2]) continue;
      a[i] = c;
      let ok = true;
      for (let j = i + 1; j < n; j++) {
        let placed = -1;
        for (let d = 0; d < p; d++) {
          if (j >= 1 && d === a[j - 1]) continue;
          if (j >= 2 && d === a[j - 2]) continue;
          placed = d;
          break;
        }
        if (placed === -1) {
          ok = false;
          break;
        }
        a[j] = placed;
      }
      if (ok) {
        let res = '';
        for (let j = 0; j < n; j++) res += String.fromCharCode(97 + a[j]);
        console.log(res);
        return;
      }
    }
  }
  console.log('NO');
}

solve();
