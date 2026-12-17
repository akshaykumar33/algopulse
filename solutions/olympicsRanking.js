'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const a = parseInt(tokens[ptr++], 10) + parseInt(tokens[ptr++], 10) + parseInt(tokens[ptr++], 10);
    const b = parseInt(tokens[ptr++], 10) + parseInt(tokens[ptr++], 10) + parseInt(tokens[ptr++], 10);
    out.push(a > b ? 1 : 2);
  }
  console.log(out.join('\n'));
}
solve();
