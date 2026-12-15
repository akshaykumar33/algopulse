'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 4 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const a = parseInt(tokens[1], 10);
  const b = parseInt(tokens[2], 10);
  const ans = new Array(n);
  if (a === b) {
    for (let i = 0; i < n; i++) ans[i] = i < a ? 1 : 2;
  } else {
    const buckets = [[], [], [], [], [], []];
    for (let i = 0; i < n; i++) {
      buckets[parseInt(tokens[3 + i], 10)].push(i);
    }
    ans.fill(2);
    let rem = a;
    if (a < b) {
      for (let v = 5; v >= 1 && rem > 0; v--) {
        const arr = buckets[v];
        for (let j = 0; j < arr.length && rem > 0; j++) {
          ans[arr[j]] = 1;
          rem--;
        }
      }
    } else {
      for (let v = 1; v <= 5 && rem > 0; v++) {
        const arr = buckets[v];
        for (let j = 0; j < arr.length && rem > 0; j++) {
          ans[arr[j]] = 1;
          rem--;
        }
      }
    }
  }
  console.log(ans.join(' '));
}

solve();
