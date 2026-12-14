const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

const MAXN = 100000;
const comp = new Uint8Array(MAXN + 1);
comp[0] = 1;
comp[1] = 1;
for (let i = 2; i * i <= MAXN; i++) {
  if (!comp[i]) {
    for (let j = i * i; j <= MAXN; j += i) {
      comp[j] = 1;
    }
  }
}

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const target = Math.max(2, n >> 1);
    let q = 2;
    for (let d = 0; d <= n; d++) {
      if (target - d >= 2 && !comp[target - d]) {
        q = target - d;
        break;
      }
      if (target + d <= n && !comp[target + d]) {
        q = target + d;
        break;
      }
    }
    const res = new Int32Array(n);
    let idx = 0;
    res[idx++] = q;
    const k = Math.min(q - 1, n - q);
    for (let d = 1; d <= k; d++) {
      res[idx++] = q - d;
      res[idx++] = q + d;
    }
    for (let v = q - k - 1; v >= 1; v--) res[idx++] = v;
    for (let v = q + k + 1; v <= n; v++) res[idx++] = v;
    out[tc] = res.join(' ');
  }
  console.log(out.join('\n'));
}

solve();
