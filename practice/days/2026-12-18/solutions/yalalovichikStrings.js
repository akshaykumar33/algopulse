const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = +input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    idx++;
    const s = input[idx++];
    const n = s.length;
    const runC = [], runL = [];
    for (let i = 0; i < n; ) {
      let j = i;
      while (j < n && s[j] === s[i]) j++;
      runC.push(s.charCodeAt(i) - 97); runL.push(j - i);
      i = j;
    }
    const best = new Array(26).fill(0);
    const pairs = new Map();
    for (let i = 0; i < runC.length; i++) {
      if (runL[i] > best[runC[i]]) best[runC[i]] = runL[i];
      if (i + 1 < runC.length) {
        const key = runC[i] * 26 + runC[i + 1];
        if (!pairs.has(key)) pairs.set(key, []);
        pairs.get(key).push([runL[i], runL[i + 1]]);
      }
    }
    let ans = 0;
    for (const b of best) ans += b;
    for (const list of pairs.values()) {
      list.sort((x, y) => y[0] - x[0]);
      let mx = 0;
      for (let i = 0; i < list.length; i++) {
        if (list[i][1] > mx) mx = list[i][1];
        const nextA = i + 1 < list.length ? list[i + 1][0] : 0;
        ans += (list[i][0] - nextA) * mx;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
