'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const x = parseInt(tokens[n + 1], 10);
  let cnt = 0;
  for (let i = 0; i < n; i++) {
    if (parseInt(tokens[1 + i], 10) === x) {
      cnt++;
      if (cnt === 2) {
        console.log(i);
        return;
      }
    }
  }
  console.log(cnt === 0 ? -1 : -2);
}

solve();
