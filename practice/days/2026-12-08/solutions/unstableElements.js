const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const runs = [];
  let prev = -1;
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    if (v === prev) runs[runs.length - 1]++;
    else { runs.push(1); prev = v; }
  }
  runs.sort((x, y) => x - y);
  let r = runs.length;
  let sumRem = n;
  let ans = 0;
  let i = 0;
  while (i < runs.length) {
    const u = runs[i];
    if (k >= r) {
      const diff = k - sumRem;
      if (diff % r === 0) {
        const delta = diff / r;
        if (u + delta >= 1) ans++;
      }
    }
    let j = i;
    while (j < runs.length && runs[j] === u) {
      sumRem -= u;
      r--;
      j++;
    }
    i = j;
  }
  out.push(ans);
}
console.log(out.join('\n'));
