const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const m = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    m[i] = parseInt(tokens[ptr++], 10);
  }
  const t = new Int32Array(n);
  t[n - 1] = m[n - 1] + 1;
  for (let i = n - 2; i >= 0; i--) {
    const need = m[i] + 1;
    const prev = t[i + 1] - 1;
    t[i] = need > prev ? need : prev;
  }
  for (let i = 1; i < n; i++) {
    if (t[i - 1] > t[i]) t[i] = t[i - 1];
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    ans += t[i] - m[i] - 1;
  }
  console.log(ans);
}

solve();
