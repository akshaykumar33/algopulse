const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let p = 0, neg = 0;
  for (let i = 0; i < n; i++) {
    if (+data[ptr++] > 0) p++;
    else neg++;
  }
  if (p === 0 || neg === 0) out.push(n + ' ' + n);
  else out.push((p > neg ? p : neg) + ' ' + (p < neg ? p : neg));
}
console.log(out.join('\n'));
