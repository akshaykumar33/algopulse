'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const k = parseInt(tokens[1], 10);
  const rem = n - 1 - k;
  const q = Math.floor(rem / k);
  const r = rem % k;
  const diam = 2 + 2 * q + (r >= 2 ? 2 : r);
  const out = [String(diam)];
  let nextNode = 2;
  for (let i = 0; i < k; i++) {
    const len = 1 + q + (i < r ? 1 : 0);
    let prev = 1;
    for (let s = 0; s < len; s++) {
      out.push(prev + ' ' + nextNode);
      prev = nextNode++;
    }
  }
  console.log(out.join('\n'));
}
solve();
