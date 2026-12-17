'use strict';
const fs = require('fs');
function solve() {
  const s = fs.readFileSync(0, 'utf8').trim();
  const st = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '#') { if (st.length > 0) st.pop(); }
    else st.push(s[i]);
  }
  console.log(st.length === 0 ? ' ' : st.join(''));
}
solve();
