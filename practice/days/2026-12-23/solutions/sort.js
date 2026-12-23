const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const q = Number(data[ptr++]);
  const a = data[ptr++];
  const b = data[ptr++];
  const pref = new Int32Array((n + 1) * 26);
  for (let i = 0; i < n; i++) {
    const prev = i * 26;
    const cur = prev + 26;
    for (let c = 0; c < 26; c++) pref[cur + c] = pref[prev + c];
    pref[cur + a.charCodeAt(i) - 97]++;
    pref[cur + b.charCodeAt(i) - 97]--;
  }
  for (let i = 0; i < q; i++) {
    const l = Number(data[ptr++]) - 1;
    const r = Number(data[ptr++]);
    const lb = l * 26;
    const rb = r * 26;
    let diff = 0;
    for (let c = 0; c < 26; c++) {
      const d = pref[rb + c] - pref[lb + c];
      diff += d < 0 ? -d : d;
    }
    out.push(diff >> 1);
  }
}

console.log(out.join('\n'));
