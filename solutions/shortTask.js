const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const MAX = 10000000;
  const sig = new Int32Array(MAX + 1);
  const pw = new Int32Array(MAX + 1);
  const primes = new Int32Array(670000);
  let pLen = 0;
  sig[1] = 1;
  for (let i = 2; i <= MAX; i++) {
    if (sig[i] === 0) {
      primes[pLen++] = i;
      sig[i] = i + 1;
      pw[i] = i + 1;
    }
    const si = sig[i];
    const pwi = pw[i];
    const lim = (MAX / i) | 0;
    for (let j = 0; j < pLen; j++) {
      const p = primes[j];
      if (p > lim) break;
      const v = i * p;
      if (i % p === 0) {
        const npw = pwi * p + 1;
        pw[v] = npw;
        sig[v] = (si / pwi) * npw;
        break;
      } else {
        pw[v] = p + 1;
        sig[v] = si * (p + 1);
      }
    }
  }

  const ans = new Int32Array(MAX + 1);
  for (let i = MAX; i >= 1; i--) {
    const s = sig[i];
    if (s <= MAX) ans[s] = i;
  }

  const T = parseInt(tokens[ptr++], 10);
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    const c = parseInt(tokens[ptr++], 10);
    out[tc] = ans[c] || -1;
  }
  console.log(out.join('\n'));
}

solve();
