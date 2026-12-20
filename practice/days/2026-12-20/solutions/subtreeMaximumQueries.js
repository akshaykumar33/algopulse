const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const n = Number(tokens[idx++]);
  const head = new Int32Array(n + 1);
  const nxt = new Int32Array(n + 1);
  head.fill(-1);
  for (let i = 1; i <= n; i++) {
    const p = Number(tokens[idx++]);
    if (p > 0) {
      nxt[i] = head[p];
      head[p] = i;
    }
  }
  const val = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) val[i] = Number(tokens[idx++]);

  const tin = new Int32Array(n + 1);
  const tout = new Int32Array(n + 1);
  const stackU = new Int32Array(n + 1);
  const stackE = new Int32Array(n + 1);
  let top = 0;
  let timer = 0;
  stackU[top] = 1;
  stackE[top] = head[1];
  tin[1] = timer++;
  top++;
  while (top > 0) {
    const u = stackU[top - 1];
    const e = stackE[top - 1];
    if (e === -1) {
      tout[u] = timer;
      top--;
    } else {
      stackE[top - 1] = nxt[e];
      stackU[top] = e;
      stackE[top] = head[e];
      tin[e] = timer++;
      top++;
    }
  }

  let sz = 1;
  while (sz < n) sz <<= 1;
  const seg = new Int32Array(sz * 2);
  for (let i = 1; i <= n; i++) seg[sz + tin[i]] = val[i];
  for (let i = sz - 1; i >= 1; i--) {
    const l = seg[i << 1];
    const r = seg[(i << 1) | 1];
    seg[i] = l > r ? l : r;
  }

  const update = (pos, v) => {
    let p = pos + sz;
    seg[p] = v;
    for (p >>= 1; p >= 1; p >>= 1) {
      const l = seg[p << 1];
      const r = seg[(p << 1) | 1];
      seg[p] = l > r ? l : r;
    }
  };
  const query = (l, r) => {
    let res = 0;
    l += sz;
    r += sz - 1;
    while (l <= r) {
      if ((l & 1) === 1) {
        if (seg[l] > res) res = seg[l];
        l++;
      }
      if ((r & 1) === 0) {
        if (seg[r] > res) res = seg[r];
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
      const u = Number(tokens[idx++]);
      const x = Number(tokens[idx++]);
      update(tin[u], x);
    } else {
      const u = Number(tokens[idx++]);
      out.push(query(tin[u], tout[u]));
    }
  }
}

solve();
console.log(out.join('\n'));
