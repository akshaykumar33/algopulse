const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  let mn = 1000000001;
  let mx = -1;
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    a[i] = v;
    if (v < mn) mn = v;
    if (v > mx) mx = v;
  }
  const b = new Int32Array(a);
  b.sort();
  let ans = -1;
  for (let i = 0; i < n; i++) {
    if (a[i] !== b[i]) {
      const d = Math.max(a[i] - mn, mx - a[i]);
      if (ans === -1 || d < ans) ans = d;
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
