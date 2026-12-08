const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const m = +data[ptr++];
const tot = new Int32Array(26);
const strs = new Array(n);
for (let i = 0; i < n; i++) {
  const s = data[ptr++];
  strs[i] = s;
  for (let j = 0; j < s.length; j++) tot[s.charCodeAt(j) - 65]++;
}
const out = new Array(n);
const cnt = new Int32Array(26);
for (let i = 0; i < n; i++) {
  cnt.fill(0);
  const s = strs[i];
  for (let j = 0; j < s.length; j++) cnt[s.charCodeAt(j) - 65]++;
  let k = m;
  for (let c = 0; c < 26; c++) {
    if (cnt[c] === 0) continue;
    const rem = tot[c] - cnt[c];
    const avail = m * rem - cnt[c];
    if (avail < 0) { k = -1; break; }
    if (rem > 0) {
      const cand = Math.floor(avail / rem);
      if (cand < k) k = cand;
    }
  }
  out[i] = k;
}
console.log(out.join(' '));
