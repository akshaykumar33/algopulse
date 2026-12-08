const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const freq = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const a = +data[ptr++];
    if (a <= n) freq[a]++;
  }
  const cnt = new Int32Array(n + 1);
  for (let d = 1; d <= n; d++) {
    const f = freq[d];
    if (f === 0) continue;
    for (let m = d; m <= n; m += d) cnt[m] += f;
  }
  let best = 0;
  for (let m = 1; m <= n; m++) {
    if (cnt[m] > best) best = cnt[m];
  }
  out.push(best);
}
console.log(out.join('\n'));
