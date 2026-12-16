'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const val = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) val[i] = nextInt() === 1 ? 1 : -1;
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * n);
  const nxt = new Int32Array(2 * n);
  let edge = 0;
  for (let i = 0; i < n - 1; i++) {
    const u = nextInt();
    const v = nextInt();
    to[edge] = v; nxt[edge] = head[u]; head[u] = edge++;
    to[edge] = u; nxt[edge] = head[v]; head[v] = edge++;
  }
  const q = new Int32Array(n);
  const par = new Int32Array(n + 1);
  let qt = 0;
  q[qt++] = 1;
  for (let qh = 0; qh < qt; qh++) {
    const u = q[qh];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v !== par[u]) {
        par[v] = u;
        q[qt++] = v;
      }
    }
  }
  const dp = new Int32Array(val);
  for (let i = n - 1; i >= 1; i--) {
    const u = q[i];
    if (dp[u] > 0) dp[par[u]] += dp[u];
  }
  const ans = new Int32Array(n + 1);
  ans[1] = dp[1];
  for (let i = 1; i < n; i++) {
    const u = q[i];
    const p = par[u];
    const up = ans[p] - (dp[u] > 0 ? dp[u] : 0);
    ans[u] = dp[u] + (up > 0 ? up : 0);
  }
  const out = new Array(n);
  for (let i = 1; i <= n; i++) out[i - 1] = ans[i];
  console.log(out.join(' '));
}

solve();
