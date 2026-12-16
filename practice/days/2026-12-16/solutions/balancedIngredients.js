'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 4 || tokens[0] === '') return;
  const arr = [
    parseInt(tokens[0], 10),
    parseInt(tokens[1], 10),
    parseInt(tokens[2], 10),
    parseInt(tokens[3], 10)
  ];
  for (let mask = 1; mask < 16; mask++) {
    let s = 0;
    for (let i = 0; i < 4; i++) {
      if (mask & (1 << i)) s += arr[i];
    }
    if (s === 0) {
      console.log('Yes');
      return;
    }
  }
  console.log('No');
}

solve();
