const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const k = parseInt(input[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(input[ptr++], 10);
    }
    if (n <= 1) {
      out.push('0');
      continue;
    }
    let base = 0;
    for (let i = 0; i + 1 < n; i++) {
      base += Math.abs(a[i] - a[i + 1]);
    }
    let best = base;
    for (let i = 0; i < n; i++) {
      let oldAdj = 0;
      if (i > 0) oldAdj += Math.abs(a[i - 1] - a[i]);
      if (i + 1 < n) oldAdj += Math.abs(a[i] - a[i + 1]);
      for (const cand of [1, k]) {
        let newAdj = 0;
        if (i > 0) newAdj += Math.abs(a[i - 1] - cand);
        if (i + 1 < n) newAdj += Math.abs(cand - a[i + 1]);
        const cur = base - oldAdj + newAdj;
        if (cur > best) best = cur;
      }
    }
    out.push(String(best));
  }
  console.log(out.join('\n'));
}

solve();
