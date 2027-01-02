const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  if (ptr >= len) return -1;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

const MOD = 1000000007;

function mul(a, b) {
  const ah = (a / 32768) | 0;
  const al = a & 32767;
  return (((ah * b) % MOD) * 32768 + al * b) % MOD;
}

function solve() {
  const n = readInt();
  if (n < 0) return;
  const x = readInt();
  const a = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    a[i] = readInt();
  }
  const head = new Int32Array(n + 1);
  head.fill(-1);
  const to = new Int32Array(2 * n);
  const next = new Int32Array(2 * n);
  let ec = 0;
  for (let i = 0; i < n - 1; i++) {
    const u = readInt();
    const v = readInt();
    to[ec] = v;
    next[ec] = head[u];
    head[u] = ec++;
    to[ec] = u;
    next[ec] = head[v];
    head[v] = ec++;
  }

  const parent = new Int32Array(n + 1);
  const order = new Int32Array(n);
  let oLen = 0;
  const stack = new Int32Array(n);
  let sTop = 0;
  stack[sTop++] = 1;
  parent[1] = -1;
  while (sTop > 0) {
    const u = stack[--sTop];
    order[oLen++] = u;
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (v !== parent[u]) {
        parent[v] = u;
        stack[sTop++] = v;
      }
    }
  }

  const tot = new Int32Array(n + 1);
  if (x === 0) {
    let cnt = 0;
    for (let idx = oLen - 1; idx >= 0; idx--) {
      const u = order[idx];
      let val = a[u];
      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        if (v !== parent[u]) val ^= tot[v];
      }
      tot[u] = val;
      if (u !== 1 && val === 0) cnt++;
    }
    if (tot[1] !== 0) {
      console.log(0);
      return;
    }
    let ans = 1;
    let base = 2;
    let e = cnt;
    while (e > 0) {
      if (e & 1) ans = mul(ans, base);
      base = mul(base, base);
      e >>= 1;
    }
    console.log(ans);
    return;
  }

  const dp0 = new Int32Array(n + 1);
  const dp1 = new Int32Array(n + 1);
  for (let idx = oLen - 1; idx >= 0; idx--) {
    const u = order[idx];
    let val = a[u];
    let d0 = 1;
    let d1 = 0;
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (v === parent[u]) continue;
      val ^= tot[v];
      let w0 = dp0[v];
      let w1 = dp1[v];
      if (tot[v] === 0) {
        w0 += dp1[v];
        if (w0 >= MOD) w0 -= MOD;
      } else if (tot[v] === x) {
        w1 += dp0[v];
        if (w1 >= MOD) w1 -= MOD;
      }
      const n0 = (mul(d0, w0) + mul(d1, w1)) % MOD;
      const n1 = (mul(d0, w1) + mul(d1, w0)) % MOD;
      d0 = n0;
      d1 = n1;
    }
    tot[u] = val;
    dp0[u] = d0;
    dp1[u] = d1;
  }

  let ans = 0;
  if (tot[1] === x) ans += dp0[1];
  if (tot[1] === 0) ans += dp1[1];
  if (ans >= MOD) ans -= MOD;
  console.log(ans);
}

solve();
