const fs = require('fs');

function calcDays(h, a, b) {
  if (h <= a) return 1n;
  return 1n + (h - b - 1n) / (a - b);
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const q = parseInt(tokens[ptr++], 10);
    let lo = 1n;
    let hi = -1n;
    const res = [];
    for (let i = 0; i < q; i++) {
      const type = parseInt(tokens[ptr++], 10);
      const a = BigInt(tokens[ptr++]);
      const b = BigInt(tokens[ptr++]);
      if (type === 1) {
        const n = BigInt(tokens[ptr++]);
        const l = n === 1n ? 1n : (n - 1n) * (a - b) + b + 1n;
        const r = (n - 1n) * (a - b) + a;
        const nLo = lo > l ? lo : l;
        const nHi = hi === -1n ? r : (hi < r ? hi : r);
        if (nLo <= nHi) {
          lo = nLo;
          hi = nHi;
          res.push('1');
        } else {
          res.push('0');
        }
      } else {
        if (hi === -1n) {
          res.push('-1');
        } else {
          const d1 = calcDays(lo, a, b);
          const d2 = calcDays(hi, a, b);
          res.push(d1 === d2 ? d1.toString() : '-1');
        }
      }
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
