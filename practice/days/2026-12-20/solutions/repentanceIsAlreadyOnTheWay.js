const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = Number(data[ptr++]);
    for (let i = 0; i < n; i++) b[i] = Number(data[ptr++]);
    const suff = new Int32Array(n);
    suff[n - 1] = a[n - 1] === b[n - 1] ? 2 : 1;
    for (let i = n - 2; i >= 0; i--) {
      const w1 = a[i] === b[i + 1] ? 2 : 1;
      const w2 = b[i] === a[i + 1] ? 2 : 1;
      suff[i] = suff[i + 1] + w1 + w2;
    }
    let best = suff[0];
    let pref = 0;
    for (let i = 0; i < n - 1; i++) {
      pref += a[i] === b[i] ? 2 : 1;
      const cross = b[i] === a[i + 1] ? 2 : 1;
      const cand = pref + cross + suff[i + 1];
      if (cand > best) best = cand;
      pref += cross;
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
