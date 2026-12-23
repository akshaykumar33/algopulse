const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const m = Number(data[ptr++]);
  const k = Number(data[ptr++]);
  const w = Number(data[ptr++]);
  const a = new Float64Array(w);
  for (let i = 0; i < w; i++) a[i] = Number(data[ptr++]);
  a.sort((x, y) => y - x);
  const cnt = new Float64Array(n * m);
  let idx = 0;
  for (let r = 0; r < n; r++) {
    const rLo = Math.max(0, r - k + 1);
    const rHi = Math.min(r, n - k);
    const rows = rHi - rLo + 1;
    for (let c = 0; c < m; c++) {
      const cLo = Math.max(0, c - k + 1);
      const cHi = Math.min(c, m - k);
      const cols = cHi - cLo + 1;
      cnt[idx++] = rows * cols;
    }
  }
  cnt.sort((x, y) => y - x);
  let ans = 0n;
  for (let i = 0; i < w; i++) {
    ans += BigInt(a[i]) * BigInt(cnt[i]);
  }
  out.push(ans.toString());
}

console.log(out.join('\n'));
