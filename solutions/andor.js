const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function combine(a, b) {
  const b0 = b & 1;
  const b1 = b >> 1;
  const a0 = a & 1;
  const a1 = a >> 1;
  const r0 = a0 === 0 ? b0 : b1;
  const r1 = a1 === 0 ? b0 : b1;
  return r0 | (r1 << 1);
}

function makeLeaf(pos, v) {
  if (pos === 0) return v | (v << 1);
  if ((pos & 1) === 1) return v << 1;
  return v | 2;
}

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    let sz = 1;
    while (sz < n) sz <<= 1;
    const seg = new Uint8Array(sz * 2);
    seg.fill(2);
    for (let i = 0; i < n; i++) {
      seg[sz + i] = makeLeaf(i, Number(tokens[idx++]));
    }
    for (let i = sz - 1; i >= 1; i--) {
      seg[i] = combine(seg[i << 1], seg[(i << 1) | 1]);
    }
    const q = Number(tokens[idx++]);
    for (let i = 0; i < q; i++) {
      const p = Number(tokens[idx++]) - 1;
      const x = Number(tokens[idx++]);
      let k = sz + p;
      seg[k] = makeLeaf(p, x);
      for (k >>= 1; k >= 1; k >>= 1) {
        seg[k] = combine(seg[k << 1], seg[(k << 1) | 1]);
      }
      out.push(seg[1] & 1);
    }
  }
}

solve();
console.log(out.join('\n'));
