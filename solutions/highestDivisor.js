'use strict';
const fs = require('fs');
function solve() {
  const n = parseInt(fs.readFileSync(0, 'utf8').trim(), 10);
  for (let d = 10; d >= 1; d--) {
    if (n % d === 0) { console.log(d); return; }
  }
}
solve();
