'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  const n = +s[0];
  const k = +s[1];
  let a = +s[2];
  let b = +s[3];

  if (a > (b + 1) * k || b > (a + 1) * k) {
    console.log('NO');
    return;
  }

  const res = new Array(n);
  let last = '';
  let run = 0;

  for (let i = 0; i < n; i++) {
    let pickG;
    if (run === k) {
      pickG = last === 'B';
    } else {
      pickG = a >= b;
    }
    if (pickG) {
      res[i] = 'G';
      a--;
      run = last === 'G' ? run + 1 : 1;
      last = 'G';
    } else {
      res[i] = 'B';
      b--;
      run = last === 'B' ? run + 1 : 1;
      last = 'B';
    }
  }
  console.log(res.join(''));
}

solve();
