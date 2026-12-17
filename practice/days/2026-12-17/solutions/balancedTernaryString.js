'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const s = tokens[1].split('').map(Number);
  const cnt = [0, 0, 0];
  for (let i = 0; i < n; i++) cnt[s[i]]++;
  const need = n / 3;
  for (let i = 0; i < n; i++) {
    if (s[i] > 0 && cnt[s[i]] > need && cnt[0] < need) {
      cnt[s[i]]--; s[i] = 0; cnt[0]++;
    } else if (s[i] === 2 && cnt[2] > need && cnt[1] < need) {
      cnt[2]--; s[i] = 1; cnt[1]++;
    }
  }
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] < 2 && cnt[s[i]] > need && cnt[2] < need) {
      cnt[s[i]]--; s[i] = 2; cnt[2]++;
    } else if (s[i] === 0 && cnt[0] > need && cnt[1] < need) {
      cnt[0]--; s[i] = 1; cnt[1]++;
    }
  }
  console.log(s.join(''));
}
solve();
