const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const n = Number(tokens[idx++]);
  let sz = 1;
  while (sz < n) sz <<= 1;
  const seg = new Int32Array(sz * 2);
  seg.fill(2147483647);
  for (let i = 0; i < n; i++) {
    seg[sz + i] = Number(tokens[idx++]);
  }
  for (let i = sz - 1; i >= 1; i--) {
    const l = seg[i << 1];
    const r = seg[(i << 1) | 1];
    seg[i] = l < r ? l : r;
  }
  const update = (pos, val) => {
    let p = pos + sz;
    seg[p] = val;
    for (p >>= 1; p >= 1; p >>= 1) {
      const l = seg[p << 1];
      const r = seg[(p << 1) | 1];
      seg[p] = l < r ? l : r;
    }
  };
  const query = (l, r) => {
    let res = 2147483647;
    l += sz;
    r += sz;
    while (l <= r) {
      if ((l & 1) === 1) {
        if (seg[l] < res) res = seg[l];
        l++;
      }
      if ((r & 1) === 0) {
        if (seg[r] < res) res = seg[r];
        r--;
      }
      l >>= 1;
      r >>= 1;
    }
    return res;
  };
  const q = Number(tokens[idx++]);
  for (let i = 0; i < q; i++) {
    const type = Number(tokens[idx++]);
    if (type === 1) {
      const a = Number(tokens[idx++]) - 1;
      const b = Number(tokens[idx++]) - 1;
      const va = seg[sz + a];
      const vb = seg[sz + b];
      if (va !== vb) {
        update(a, vb);
        update(b, va);
      }
    } else {
      const l = Number(tokens[idx++]) - 1;
      const r = Number(tokens[idx++]) - 1;
      out.push(query(l, r));
    }
  }
}

solve();
console.log(out.join('\n'));
