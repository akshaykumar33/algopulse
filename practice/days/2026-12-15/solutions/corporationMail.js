'use strict';

const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (!s) return;
  let pos = 0;
  let ans = 0;
  const anc = new Map();
  function parse() {
    const start = pos;
    while (pos < s.length && s[pos] >= 'A' && s[pos] <= 'Z') pos++;
    const name = s.slice(start, pos);
    const prev = anc.get(name) || 0;
    ans += prev;
    anc.set(name, prev + 1);
    if (s[pos] === ':') {
      pos++;
      while (true) {
        parse();
        if (s[pos] === ',') pos++;
        else break;
      }
    }
    pos++;
    anc.set(name, prev);
  }
  parse();
  console.log(ans);
}

solve();
