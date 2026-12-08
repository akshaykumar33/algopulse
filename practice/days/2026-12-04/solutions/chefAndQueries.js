const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function addBit(bit, idx, val, n) {
  for (; idx <= n; idx += idx & -idx) bit[idx] += val;
}

function queryBit(bit, idx) {
  let s = 0n;
  for (; idx > 0; idx -= idx & -idx) s += bit[idx];
  return s;
}

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const q = parseInt(toks[ptr++], 10);
  const a = new BigInt64Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = BigInt(toks[ptr++]);
  const b0 = new BigInt64Array(n + 2);
  const b1 = new BigInt64Array(n + 2);
  const b2 = new BigInt64Array(n + 2);
  const out = [];
  for (let i = 0; i < q; i++) {
    const tp = parseInt(toks[ptr++], 10);
    if (tp === 1) {
      const l = parseInt(toks[ptr++], 10);
      const r = parseInt(toks[ptr++], 10);
      const x = BigInt(toks[ptr++]);
      const d = x - BigInt(l);
      const c0 = d * d;
      const c1 = 2n * d;
      const c2 = 1n;
      addBit(b0, l, c0, n + 1);
      addBit(b0, r + 1, -c0, n + 1);
      addBit(b1, l, c1, n + 1);
      addBit(b1, r + 1, -c1, n + 1);
      addBit(b2, l, c2, n + 1);
      addBit(b2, r + 1, -c2, n + 1);
    } else {
      const y = parseInt(toks[ptr++], 10);
      const yb = BigInt(y);
      const v = a[y] + queryBit(b0, y) + queryBit(b1, y) * yb + queryBit(b2, y) * yb * yb;
      out.push(v.toString());
    }
  }
  console.log(out.join('\n'));
}

solve();
