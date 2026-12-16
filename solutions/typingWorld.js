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
    ptr++;
    const s = tokens[ptr++];
    const l = tokens[ptr++];
    const left = new Set(l);
    let best = 0;
    let cur = 0;
    let prev = null;
    for (let i = 0; i < n; i++) {
      const hand = left.has(s[i]);
      if (hand === prev) cur++;
      else { cur = 1; prev = hand; }
      if (cur > best) best = cur;
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
