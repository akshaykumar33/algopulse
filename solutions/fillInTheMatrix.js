const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  if (m === 1) {
    out.push('0');
    for (let i = 0; i < n; i++) out.push('0');
    continue;
  }
  const ans = Math.min(n + 1, m);
  out.push(String(ans));
  const lim = Math.min(n, m - 1);
  for (let i = 0; i < n; i++) {
    const sh = (i % lim) + 1;
    const row = new Array(m);
    for (let j = 0; j < m; j++) row[j] = (j + sh) % m;
    out.push(row.join(' '));
  }
}
console.log(out.join('\n'));
