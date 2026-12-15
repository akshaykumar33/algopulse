'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 3 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const a = parseInt(tokens[1], 10);
  const b = parseInt(tokens[2], 10);
  if (b === 0 && a > 0 && n === a + 1) {
    console.log(-1);
    return;
  }
  const ans = [1];
  let curMax = 1;
  let sum = 1;
  if (b === 0 && a > 0) {
    ans.push(1);
    sum = 2;
  }
  for (let i = 0; i < b; i++) {
    const v = sum + 1;
    ans.push(v);
    curMax = v;
    sum += v;
  }
  for (let i = 0; i < a; i++) {
    const v = curMax + 1;
    ans.push(v);
    curMax = v;
    sum += v;
  }
  while (ans.length < n) ans.push(1);
  console.log(ans.join(' '));
}

solve();
