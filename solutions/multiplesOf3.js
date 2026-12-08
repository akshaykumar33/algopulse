const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const q = parseInt(toks[ptr++], 10);
  const sz = 4 * n + 4;
  const c0 = new Int32Array(sz);
  const c1 = new Int32Array(sz);
  const c2 = new Int32Array(sz);
  const lazy = new Int32Array(sz);

  function build(node, l, r) {
    if (l === r) {
      c0[node] = 1;
      return;
    }
    const mid = (l + r) >> 1;
    build(node * 2, l, mid);
    build(node * 2 + 1, mid + 1, r);
    c0[node] = c0[node * 2] + c0[node * 2 + 1];
  }

  function apply(node, times) {
    const k = times % 3;
    if (k === 1) {
      const t0 = c0[node];
      c0[node] = c2[node];
      c2[node] = c1[node];
      c1[node] = t0;
    } else if (k === 2) {
      const t0 = c0[node];
      c0[node] = c1[node];
      c1[node] = c2[node];
      c2[node] = t0;
    }
    lazy[node] = (lazy[node] + k) % 3;
  }

  function push(node) {
    if (lazy[node] !== 0) {
      apply(node * 2, lazy[node]);
      apply(node * 2 + 1, lazy[node]);
      lazy[node] = 0;
    }
  }

  function update(node, l, r, ql, qr) {
    if (ql <= l && r <= qr) {
      apply(node, 1);
      return;
    }
    push(node);
    const mid = (l + r) >> 1;
    if (ql <= mid) update(node * 2, l, mid, ql, qr);
    if (qr > mid) update(node * 2 + 1, mid + 1, r, ql, qr);
    c0[node] = c0[node * 2] + c0[node * 2 + 1];
    c1[node] = c1[node * 2] + c1[node * 2 + 1];
    c2[node] = c2[node * 2] + c2[node * 2 + 1];
  }

  function query(node, l, r, ql, qr) {
    if (ql <= l && r <= qr) return c0[node];
    push(node);
    const mid = (l + r) >> 1;
    let res = 0;
    if (ql <= mid) res += query(node * 2, l, mid, ql, qr);
    if (qr > mid) res += query(node * 2 + 1, mid + 1, r, ql, qr);
    return res;
  }

  build(1, 0, n - 1);
  const out = [];
  for (let i = 0; i < q; i++) {
    const tp = parseInt(toks[ptr++], 10);
    const a = parseInt(toks[ptr++], 10);
    const b = parseInt(toks[ptr++], 10);
    if (tp === 0) update(1, 0, n - 1, a, b);
    else out.push(query(1, 0, n - 1, a, b));
  }
  console.log(out.join('\n'));
}

solve();
