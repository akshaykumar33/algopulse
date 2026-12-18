'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const a = new Array(n);
  if (tokens[ptr] && tokens[ptr].length === n && n > 1 && tokens.length < n + 4) {
    const s = tokens[ptr++];
    for (let i = 0; i < n; i++) a[i] = s.charCodeAt(i) - 48;
  } else {
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
  }
  const m = parseInt(tokens[ptr++], 10);
  const b = new Array(m);
  if (tokens[ptr] && tokens[ptr].length === m && m > 1 && tokens.length - ptr < m) {
    const s = tokens[ptr++];
    for (let i = 0; i < m; i++) b[i] = s.charCodeAt(i) - 48;
  } else {
    for (let i = 0; i < m; i++) b[i] = parseInt(tokens[ptr++], 10);
  }
  const dp = new Int32Array(m);
  const parent = new Int32Array(m).fill(-1);
  for (let i = 0; i < n; i++) {
    let curMax = 0;
    let curIdx = -1;
    for (let j = 0; j < m; j++) {
      if (a[i] === b[j]) {
        if (curMax + 1 > dp[j]) {
          dp[j] = curMax + 1;
          parent[j] = curIdx;
        }
      } else if (b[j] < a[i]) {
        if (dp[j] > curMax) {
          curMax = dp[j];
          curIdx = j;
        }
      }
    }
  }
  let ans = 0, bestJ = -1;
  for (let j = 0; j < m; j++) {
    if (dp[j] > ans) {
      ans = dp[j];
      bestJ = j;
    }
  }
  const seq = [];
  for (let j = bestJ; j !== -1; j = parent[j]) seq.push(b[j]);
  seq.reverse();
  console.log(ans + '\n' + seq.join(''));
}
solve();
