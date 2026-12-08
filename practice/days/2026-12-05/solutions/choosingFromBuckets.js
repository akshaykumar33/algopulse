const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  let p = new Float64Array(k);
  for (let i = 0; i < n; i++) {
    const a = new Int32Array(k);
    let s = 0;
    for (let j = 0; j < k; j++) {
      a[j] = parseInt(toks[ptr++], 10);
      s += a[j];
    }
    if (i === 0) {
      for (let j = 0; j < k; j++) p[j] = a[j] / s;
    } else {
      const den = s + 1;
      for (let j = 0; j < k; j++) p[j] = (a[j] + p[j]) / den;
    }
  }
  const out = new Array(k);
  for (let j = 0; j < k; j++) out[j] = p[j].toFixed(6);
  console.log(out.join(' '));
}

solve();
