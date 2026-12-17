'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const a = new Int32Array(n);
  const cnt = new Int32Array(101);
  for (let i = 0; i < n; i++) {
    a[i] = parseInt(tokens[1 + i], 10);
    cnt[a[i]]++;
  }
  let nice = 0, bigVal = -1;
  for (let v = 1; v <= 100; v++) {
    if (cnt[v] === 1) nice++;
    else if (cnt[v] >= 3) bigVal = v;
  }
  if (nice % 2 === 1 && bigVal === -1) {
    console.log('NO');
    return;
  }
  const ans = new Array(n).fill('A');
  let half = Math.floor(nice / 2);
  let usedBig = false;
  for (let i = 0; i < n; i++) {
    if (cnt[a[i]] === 1 && half > 0) {
      ans[i] = 'B';
      half--;
    } else if (nice % 2 === 1 && a[i] === bigVal && !usedBig) {
      ans[i] = 'B';
      usedBig = true;
    }
  }
  console.log('YES\n' + ans.join(''));
}
solve();
