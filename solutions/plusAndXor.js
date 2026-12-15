'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const A = BigInt(tokens[0]);
  const B = BigInt(tokens[1]);
  if (A < B || ((A - B) & 1n) !== 0n) {
    console.log(-1);
    return;
  }
  const X = (A - B) >> 1n;
  if ((X & B) !== 0n) {
    console.log(-1);
    return;
  }
  const Y = A - X;
  console.log(X.toString() + ' ' + Y.toString());
}

solve();
