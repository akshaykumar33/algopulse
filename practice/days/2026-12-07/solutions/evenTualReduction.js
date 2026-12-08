const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const s = data[ptr++];
  const cnt = new Int32Array(26);
  for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;
  let ok = true;
  for (let i = 0; i < 26; i++) {
    if (cnt[i] & 1) { ok = false; break; }
  }
  out.push(ok ? 'YES' : 'NO');
}
console.log(out.join('\n'));
