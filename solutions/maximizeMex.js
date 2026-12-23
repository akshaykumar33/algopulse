const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const x = Number(data[ptr++]);
  const cnt = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const v = Number(data[ptr++]);
    if (v <= n) cnt[v]++;
  }
  let ans = n;
  for (let m = 0; m <= n; m++) {
    if (cnt[m] === 0) {
      ans = m;
      break;
    }
    const extra = cnt[m] - 1;
    if (extra > 0 && m + x <= n) {
      cnt[m + x] += extra;
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
