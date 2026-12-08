const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const s = toks[ptr++];
    let totalOnes = 0;
    const arr = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const v = s.charCodeAt(i) - 48;
      arr[i] = v;
      totalOnes += v;
    }
    let best = n + 1;
    for (let d = 1; d * d <= n; d++) {
      if (n % d !== 0) continue;
      for (let t = 0; t < 2; t++) {
        if (t === 1 && d * d === n) break;
        const step = t === 0 ? d : (n / d);
        const need = n / step;
        if (need - totalOnes >= best) continue;
        for (let r = 0; r < step; r++) {
          let c = 0;
          for (let i = r; i < n; i += step) {
            c += arr[i];
          }
          const ops = totalOnes + need - 2 * c;
          if (ops < best) best = ops;
        }
      }
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
