'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 4 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const m = parseInt(tokens[1], 10);
  const a = parseInt(tokens[2], 10);
  const b = parseInt(tokens[3], 10);
  const r1 = Math.floor((a - 1) / m);
  const c1 = (a - 1) % m;
  const r2 = Math.floor((b - 1) / m);
  const c2 = (b - 1) % m;
  const startFull = c1 === 0;
  const endFull = c2 === m - 1 || b === n;
  if (r1 === r2 || (startFull && endFull)) {
    console.log(1);
  } else if (r2 === r1 + 1 || startFull || endFull || c2 + 1 === c1) {
    console.log(2);
  } else {
    console.log(3);
  }
}

solve();
