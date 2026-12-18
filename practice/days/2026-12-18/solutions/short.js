const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const MAX = 400005;
const spf = new Int32Array(MAX);
for (let i = 2; i < MAX; i++) if (!spf[i]) for (let j = i; j < MAX; j += i) if (!spf[j]) spf[j] = i;

const divs = new Float64Array(1 << 16);
const cnt = new Int32Array(MAX);
const ps = new Int32Array(64);

function solve() {
  const t = parseInt(input[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(input[idx++]);
    const kb = BigInt(input[idx++]);
    if (n === 0) {
      out.push(((kb - 1n) * (kb - 1n)).toString());
      continue;
    }
    const lb = kb - BigInt(n) - 1n;
    const lim = lb > 1000000000000000n ? 1e15 : Number(lb);
    const X = Math.min(lim, Math.floor((1 + Math.SQRT2) * n) + 2);
    let ans = 0;
    const B = Math.min(X, 2000);
    for (let x = B + 1; x <= X; x++) {
      const D = n * (x + n - 1);
      const cmax = Math.floor((D + n * x) / (x * x));
      for (let c = Math.floor(n / x) + 1; c <= cmax; c++) {
        const den = c * x - n;
        if (D % den !== 0) continue;
        const y = D / den;
        if (y < x || y > lim) continue;
        ans += x === y ? 1 : 2;
      }
    }
    for (let x = 1; x <= B; x++) {
      let pc = 0;
      for (const v0 of [n, x + n - 1]) {
        let v = v0;
        while (v > 1) {
          const p = spf[v];
          if (!cnt[p]) ps[pc++] = p;
          while (v % p === 0) { v /= p; cnt[p]++; }
        }
      }
      let len = 1;
      divs[0] = 1;
      for (let i = 0; i < pc; i++) {
        const p = ps[i], e = cnt[p];
        cnt[p] = 0;
        const base = len;
        let pw = 1;
        for (let j = 0; j < e; j++) {
          pw *= p;
          for (let q = 0; q < base; q++) divs[len++] = divs[q] * pw;
        }
      }
      for (let i = 0; i < len; i++) {
        const y = divs[i];
        if (y < x || y > lim) continue;
        if ((n * (x + y + n - 1)) % (x * y) === 0) ans += x === y ? 1 : 2;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
