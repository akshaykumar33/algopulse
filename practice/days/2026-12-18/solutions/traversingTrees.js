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
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt(), q = nextInt();
    const a = new Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = nextInt();
    const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(2 * n), to = new Int32Array(2 * n);
    let e = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = nextInt(), v = nextInt();
      to[e] = v; nxt[e] = head[u]; head[u] = e++;
      to[e] = u; nxt[e] = head[v]; head[v] = e++;
    }
    const tin = new Int32Array(n + 1), tout = new Int32Array(n + 1), dep = new Int32Array(n + 1), par = new Int32Array(n + 1);
    const it = new Int32Array(n + 1), st = new Int32Array(n + 1);
    let sp = 0, timer = 0;
    st[sp++] = 1; par[1] = 0; tin[1] = timer++;
    for (let i = 1; i <= n; i++) it[i] = head[i];
    while (sp) {
      const u = st[sp - 1];
      if (it[u] === -1) { tout[u] = timer - 1; sp--; continue; }
      const v = to[it[u]]; it[u] = nxt[it[u]];
      if (v === par[u]) continue;
      par[v] = u; dep[v] = dep[u] + 1; tin[v] = timer++; st[sp++] = v;
    }
    let size = 1;
    while (size < n) size <<= 1;
    const sum = [new Float64Array(2 * size), new Float64Array(2 * size)];
    const clr = [new Uint8Array(2 * size), new Uint8Array(2 * size)];
    for (let i = 1; i <= n; i++) sum[dep[i] & 1][size + tin[i]] = a[i];
    for (let p = 0; p < 2; p++) for (let i = size - 1; i >= 1; i--) sum[p][i] = sum[p][2 * i] + sum[p][2 * i + 1];
    let S, C;
    function push(x) {
      if (C[x]) {
        C[2 * x] = C[2 * x + 1] = 1; S[2 * x] = S[2 * x + 1] = 0; C[x] = 0;
      }
    }
    function take(x, l, r, ql, qr) {
      if (qr < l || r < ql || S[x] === 0) return 0;
      if (ql <= l && r <= qr) { const s = S[x]; S[x] = 0; C[x] = 1; return s; }
      push(x);
      const m = (l + r) >> 1;
      const s = take(2 * x, l, m, ql, qr) + take(2 * x + 1, m + 1, r, ql, qr);
      S[x] = S[2 * x] + S[2 * x + 1];
      return s;
    }
    function add(x, l, r, p, v) {
      if (l === r) { S[x] += v; return; }
      push(x);
      const m = (l + r) >> 1;
      if (p <= m) add(2 * x, l, m, p, v); else add(2 * x + 1, m + 1, r, p, v);
      S[x] = S[2 * x] + S[2 * x + 1];
    }
    for (let i = 0; i < q; i++) {
      const v = nextInt();
      const p = dep[v] & 1;
      S = sum[p]; C = clr[p];
      if (tout[v] > tin[v]) {
        const s = take(1, 0, size - 1, tin[v] + 1, tout[v]);
        if (s) add(1, 0, size - 1, tin[v], s);
      }
    }
    for (let p = 0; p < 2; p++) {
      S = sum[p]; C = clr[p];
      for (let x = 1; x < size; x++) push(x);
    }
    const res = new Array(n);
    for (let i = 1; i <= n; i++) res[i - 1] = sum[dep[i] & 1][size + tin[i]];
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
