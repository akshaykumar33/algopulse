const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const p = new Uint8Array(n);
    for (let i = 0; i < n; i++) p[i] = parseInt(toks[ptr++], 10) & 1;
    const p0 = p[0];
    const pEnd = p[n - 1];
    if (p0 === pEnd) {
      let c = 0;
      for (let i = 1; i < n; i++) if (p[i] === p0) c++;
      out.push(c);
      continue;
    }
    const pref0 = new Int32Array(n);
    for (let i = 1; i < n; i++) pref0[i] = pref0[i - 1] + (p[i] === p0 ? 1 : 0);
    const suff1 = new Int32Array(n + 1);
    for (let i = n - 2; i >= 0; i--) suff1[i] = suff1[i + 1] + (p[i + 1] === pEnd ? 1 : 0);
    let nextDiff = -1;
    let ans = 1e9;
    for (let i = n - 1; i >= 0; i--) {
      if (p[i] === pEnd) {
        nextDiff = i;
      } else if (nextDiff !== -1) {
        const steps = pref0[i] + 1 + suff1[nextDiff];
        if (steps < ans) ans = steps;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
