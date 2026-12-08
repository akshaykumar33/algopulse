const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const p = new Int32Array(n);
  const r = new Int32Array(n);
  for (let i = 0; i < n; i++) p[i] = +data[ptr++];
  for (let i = 0; i < n; i++) r[i] = +data[ptr++];
  p.sort();
  r.sort();
  let i = 0, j = 0, cnt = 0;
  while (i < n && j < n) {
    if (p[i] <= r[j]) { cnt++; i++; j++; }
    else j++;
  }
  out.push(cnt);
}
console.log(out.join('\n'));
