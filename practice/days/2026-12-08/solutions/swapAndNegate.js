const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    b[i] = (i & 1) ? -v : v;
  }
  b.sort();
  const negCnt = n >> 1;
  let ans = 0;
  for (let i = 0; i < negCnt; i++) ans -= b[i];
  for (let i = negCnt; i < n; i++) ans += b[i];
  out.push(ans);
}
console.log(out.join('\n'));
