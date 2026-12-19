'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const root = { ch: new Map(), allow: false };
  const blocked = [];
  for (let i = 0; i < n; i++) {
    const type = tokens[ptr++];
    const s = tokens[ptr++];
    if (type === '+') {
      let cur = root;
      cur.allow = true;
      for (let j = 0; j < s.length; j++) {
        const c = s[j];
        if (!cur.ch.has(c)) cur.ch.set(c, { ch: new Map(), allow: false });
        cur = cur.ch.get(c);
        cur.allow = true;
      }
    } else {
      blocked.push(s);
    }
  }
  const filters = new Set();
  for (const s of blocked) {
    let cur = root;
    let pref = '';
    let ok = false;
    for (let j = 0; j < s.length; j++) {
      const c = s[j];
      pref += c;
      if (!cur.ch.has(c)) {
        filters.add(pref);
        ok = true;
        break;
      }
      cur = cur.ch.get(c);
    }
    if (!ok) {
      console.log(-1);
      return;
    }
  }
  const res = Array.from(filters).sort();
  console.log(res.length + '\n' + res.join('\n'));
}
solve();

