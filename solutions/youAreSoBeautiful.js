const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  const last = new Map();
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    a[i] = v;
    last.set(v, i);
  }
  const suff = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    suff[i] = suff[i + 1] + (last.get(a[i]) === i ? 1 : 0);
  }
  const seen = new Set();
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (!seen.has(a[i])) {
      seen.add(a[i]);
      ans += suff[i];
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
