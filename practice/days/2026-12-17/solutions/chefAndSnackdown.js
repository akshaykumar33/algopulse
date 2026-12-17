'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const good = new Set([2010, 2015, 2016, 2017, 2019]);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const y = parseInt(tokens[ptr++], 10);
    out.push(good.has(y) ? 'HOSTED' : 'NOT HOSTED');
  }
  console.log(out.join('\n'));
}
solve();
