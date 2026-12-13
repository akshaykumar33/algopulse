const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

const MOD = 998244353;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const usedR = new Int32Array(200005);
  const usedC = new Int32Array(200005);
  const xs = new Int32Array(200005);
  const ys = new Int32Array(200005);
  const out = new Array(T);

  for (let tc = 0; tc < T; tc++) {
    const stamp = tc + 1;
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const q = parseInt(tokens[ptr++], 10);
    for (let i = 0; i < q; i++) {
      xs[i] = parseInt(tokens[ptr++], 10);
      ys[i] = parseInt(tokens[ptr++], 10);
    }

    let ans = 1;
    let cntR = 0;
    let cntC = 0;
    for (let i = q - 1; i >= 0; i--) {
      const r = xs[i];
      const c = ys[i];
      const hasR = usedR[r] !== stamp && cntC < m;
      const hasC = usedC[c] !== stamp && cntR < n;
      if (hasR || hasC) {
        ans = (ans * k) % MOD;
      }
      if (usedR[r] !== stamp) {
        usedR[r] = stamp;
        cntR++;
      }
      if (usedC[c] !== stamp) {
        usedC[c] = stamp;
        cntC++;
      }
      if (cntR === n || cntC === m) break;
    }
    out[tc] = ans;
  }
  console.log(out.join('\n'));
}

solve();
