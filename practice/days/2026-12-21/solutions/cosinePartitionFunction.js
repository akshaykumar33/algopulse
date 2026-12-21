const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function polyMul(a, b, n) {
  const c = new Float64Array(n + 1);
  for (let i = 0; i <= n; i++) {
    const ai = a[i];
    if (ai === 0) continue;
    for (let j = 0; j + i <= n; j++) {
      c[i + j] += ai * b[j];
    }
  }
  return c;
}

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    let m = Number(input[ptr++]);
    const n = Number(input[ptr++]);
    const x = Number(input[ptr++]);
    let base = new Float64Array(n + 1);
    for (let k = 0; k <= n; k++) {
      base[k] = Math.cos((k * x) / n);
    }
    let res = new Float64Array(n + 1);
    res[0] = 1;
    while (m > 0) {
      if (m & 1) res = polyMul(res, base, n);
      m >>>= 1;
      if (m > 0) base = polyMul(base, base, n);
    }
    out.push(res[n].toFixed(10));
  }
  console.log(out.join('\n'));
}

solve();
