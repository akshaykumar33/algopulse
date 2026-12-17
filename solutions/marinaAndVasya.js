'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 4 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const t = parseInt(tokens[1], 10);
  const s1 = tokens[2];
  const s2 = tokens[3];
  const same = [], diff = [];
  for (let i = 0; i < n; i++) {
    if (s1[i] === s2[i]) same.push(i);
    else diff.push(i);
  }
  const minDiffNeeded = Math.ceil(diff.length / 2);
  if (t < minDiffNeeded) { console.log(-1); return; }
  const res = new Array(n);
  const other = (a, b) => {
    for (let c = 97; c <= 99; c++) {
      const ch = String.fromCharCode(c);
      if (ch !== a && ch !== b) return ch;
    }
    return 'a';};
  let rem1 = t, rem2 = t;
  const pairs = Math.min(Math.floor(diff.length / 2), n - t);
  let di = 0;
  for (let k = 0; k < pairs; k++) {
    const i1 = diff[di++];
    const i2 = diff[di++];
    res[i1] = s1[i1];
    res[i2] = s2[i2];
    rem1--;
    rem2--;
  }
  while (di < diff.length) {
    const idx = diff[di++];
    res[idx] = other(s1[idx], s2[idx]);
    rem1--;
    rem2--;
  }
  for (let k = 0; k < same.length; k++) {
    const idx = same[k];
    if (rem1 > 0) {
      res[idx] = other(s1[idx], s1[idx]);
      rem1--;
      rem2--;
    } else {
      res[idx] = s1[idx];
    }
  }
  if (rem1 !== 0 || rem2 !== 0) console.log(-1);
  else console.log(res.join(''));
}
solve();
