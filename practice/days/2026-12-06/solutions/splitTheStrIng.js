const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const s = data[ptr++];
  const last = s[n - 1];
  let ok = false;
  for (let i = 0; i < n - 1; i++) {
    if (s[i] === last) { ok = true; break; }
  }
  out.push(ok ? 'YES' : 'NO');
}
console.log(out.join('\n'));
