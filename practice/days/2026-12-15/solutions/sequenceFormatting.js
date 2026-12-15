'use strict';

const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (!s) return;
  const toks = [];
  let i = 0;
  while (i < s.length) {
    if (s[i] === ' ') {
      i++;
    } else if (s[i] === ',') {
      toks.push({ t: 1, s: ',' });
      i++;
    } else if (s[i] === '.') {
      toks.push({ t: 2, s: '...' });
      i += 3;
    } else {
      const st = i;
      while (i < s.length && s[i] >= '0' && s[i] <= '9') i++;
      toks.push({ t: 0, s: s.slice(st, i) });
    }
  }
  const out = [];
  for (let k = 0; k < toks.length; k++) {
    if (k > 0) {
      const p = toks[k - 1].t;
      const c = toks[k].t;
      if (p === 1 || c === 2 || (p === 0 && c === 0)) out.push(' ');
    }
    out.push(toks[k].s);
  }
  console.log(out.join(''));
}

solve();
