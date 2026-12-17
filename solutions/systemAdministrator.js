'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 3 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const m = parseInt(tokens[1], 10);
  const v = parseInt(tokens[2], 10);
  const maxEdges = ((n - 1) * (n - 2)) / 2 + 1;
  if (m < n - 1 || m > maxEdges) {
    console.log(-1);
    return;
  }
  const iso = v === 1 ? 2 : 1;
  const others = [];
  for (let i = 1; i <= n; i++) {
    if (i !== v && i !== iso) others.push(i);
  }
  const out = [v + ' ' + iso];
  for (let i = 0; i < others.length; i++) out.push(v + ' ' + others[i]);
  let rem = m - (n - 1);
  for (let i = 0; i < others.length && rem > 0; i++) {
    for (let j = i + 1; j < others.length && rem > 0; j++) {
      out.push(others[i] + ' ' + others[j]);
      rem--;
    }
  }
  console.log(out.join('\n'));
}
solve();
