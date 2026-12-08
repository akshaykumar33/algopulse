const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const q = +data[ptr++];
  const s = data[ptr++];
  const pref = new Int32Array(n + 1);
  for (let i = 0; i < n - 1; i++) {
    pref[i + 1] = pref[i] + (s[i] === s[i + 1] ? 1 : 0);
  }
  for (let i = 0; i < q; i++) {
    const l = +data[ptr++];
    const r = +data[ptr++];
    const k = +data[ptr++];
    const bad = pref[r - 1] - pref[l - 1];
    out.push(((bad + 1) >> 1) <= k ? 'YES' : 'NO');
  }
}
console.log(out.join('\n'));
