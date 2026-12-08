const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const pref = new Int32Array(n + 1);
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    const v = +data[ptr++];
    pref[i] = pref[i - 1];
    if (v < i) {
      if (v > 0) ans += pref[v - 1];
      pref[i]++;
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
