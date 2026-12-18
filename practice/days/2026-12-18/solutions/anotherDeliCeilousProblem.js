const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
function nextInt() {
  while (buf[pos] < 48) pos++;
  let v = 0;
  while (pos < buf.length && buf[pos] >= 48) v = v * 10 + buf[pos++] - 48;
  return v;
}

function solve() {
  const n = nextInt(), q = nextInt();
  const a = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = nextInt();
  const V = 100000;
  const bit = new Int32Array(V + 1);
  const qx = new Int32Array(q), ev = [];
  for (let i = 0; i < q; i++) {
    qx[i] = nextInt();
    const l = nextInt(), r = nextInt();
    ev.push([r, i, 1], [l - 1, i, -1]);
  }
  ev.sort((u, v) => u[0] - v[0]);
  const pre = (p) => { let s = 0; for (; p > 0; p -= p & -p) s += bit[p]; return s; };
  const ans = new Float64Array(q);
  let ptr = 0;
  for (const [p, i, sg] of ev) {
    while (ptr < p) { ptr++; for (let j = a[ptr]; j <= V; j += j & -j) bit[j]++; }
    if (p === 0) continue;
    const x = qx[i];
    let s = 0, lo = 1, prev = 0;
    while (lo <= V) {
      const k = Math.floor((x + lo - 1) / lo);
      const hi = k === 1 ? V : Math.min(V, Math.floor((x - 1) / (k - 1)));
      const c = pre(hi);
      s += k * (c - prev);
      prev = c;
      lo = hi + 1;
    }
    ans[i] += sg * s;
  }
  console.log(Array.from(ans).join('\n'));
}

solve();
