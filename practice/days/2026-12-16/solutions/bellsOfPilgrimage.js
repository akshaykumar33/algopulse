'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const x = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const p = parseInt(tokens[ptr++], 10);
    const first = k < x ? k : x;
    const rem = k > x ? k - x : 0;
    const bonus = k === n ? 20 : 0;
    out.push(p + first * 10 + rem * 5 + bonus);
  }
  console.log(out.join('\n'));
}

solve();
