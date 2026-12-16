'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const items = new Array(n);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const s = tokens[1 + i];
    let sc = 0, hc = 0;
    for (let j = 0; j < s.length; j++) {
      if (s[j] === 's') sc++;
      else { hc++; ans += sc; }
    }
    items[i] = { s: sc, h: hc };
  }
  items.sort((a, b) => b.s * a.h - a.s * b.h);
  let curS = 0;
  for (let i = 0; i < n; i++) {
    ans += curS * items[i].h;
    curS += items[i].s;
  }
  console.log(ans);
}

solve();
