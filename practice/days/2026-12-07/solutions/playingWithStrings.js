const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const s = data[ptr++];
  const r = data[ptr++];
  let c1 = 0, c2 = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === '1') c1++;
    if (r[i] === '1') c2++;
  }
  out.push(c1 === c2 ? 'YES' : 'NO');
}
console.log(out.join('\n'));
