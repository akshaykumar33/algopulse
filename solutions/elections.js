'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const byParty = Array.from({ length: m + 1 }, () => []);
  let myVotes = 0;
  for (let i = 0; i < n; i++) {
    const p = parseInt(tokens[ptr++], 10);
    const c = parseInt(tokens[ptr++], 10);
    if (p === 1) myVotes++;
    else byParty[p].push(c);
  }
  const all = [];
  for (let p = 2; p <= m; p++) {
    byParty[p].sort((a, b) => a - b);
    const arr = byParty[p];
    for (let i = 0; i < arr.length; i++) {
      all.push([arr[i], p, i]);
    }
  }
  all.sort((a, b) => a[0] - b[0]);
  const needArr = new Int32Array(m + 1);
  let ans = Infinity;
  for (let target = Math.max(1, myVotes); target <= n; target++) {
    let cost = 0;
    let cur = myVotes;
    for (let p = 2; p <= m; p++) {
      const arr = byParty[p];
      const need = arr.length - (target - 1);
      if (need > 0) {
        needArr[p] = need;
        for (let i = 0; i < need; i++) cost += arr[i];
        cur += need;
      } else {
        needArr[p] = 0;
      }
    }
    if (cur < target) {
      let remNeed = target - cur;
      for (let i = 0; i < all.length && remNeed > 0; i++) {
        const item = all[i];
        if (item[2] >= needArr[item[1]]) {
          cost += item[0];
          remNeed--;
        }
      }
    }
    if (cost < ans) ans = cost;
  }
  console.log(ans);
}
solve();
