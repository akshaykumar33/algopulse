const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    const c = new Uint8Array(n + 1);
    let tot0 = 0;
    let tot1 = 0;
    for (let i = 1; i <= n; i++) {
      c[i] = Number(tokens[idx++]);
      if (c[i] === 0) tot0++;
      else tot1++;
    }
    const head = new Int32Array(n + 1);
    const to = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    head.fill(-1);
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = Number(tokens[idx++]);
      const v = Number(tokens[idx++]);
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }

    const par = new Int32Array(n + 1);
    const depth = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let oLen = 0;
    order[oLen++] = 1;
    for (let i = 0; i < n; i++) {
      const u = order[i];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === par[u]) continue;
        par[v] = u;
        depth[v] = depth[u] + 1;
        order[oLen++] = v;
      }
    }

    const sub0 = new Int32Array(n + 1);
    const sub1 = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      if (c[u] === 0) sub0[u]++;
      else sub1[u]++;
      const p = par[u];
      if (p > 0) {
        sub0[p] += sub0[u];
        sub1[p] += sub1[u];
      }
    }

    let base = 0n;
    for (let u = 2; u <= n; u++) {
      const a = BigInt(sub0[u]);
      const b = BigInt(sub1[u]);
      base += a * BigInt(tot0 - sub0[u]) + b * BigInt(tot1 - sub1[u]);
    }

    const pref0 = new Float64Array(n + 1);
    const pref1 = new Float64Array(n + 1);
    for (let i = 1; i < n; i++) {
      const u = order[i];
      const p = par[u];
      pref0[u] = pref0[p] + sub0[p];
      pref1[u] = pref1[p] + sub1[p];
    }

    const stack = new Int32Array(n + 1);
    const dfsU = new Int32Array(n + 1);
    const dfsE = new Int32Array(n + 1);
    const dfsD = new Int32Array(n + 1);
    let top = 0;
    dfsU[top] = 1;
    dfsE[top] = head[1];
    dfsD[top] = 0;
    stack[0] = 1;
    top++;

    let bestDelta = 0n;
    while (top > 0) {
      const u = dfsU[top - 1];
      const e = dfsE[top - 1];
      if (e === -1) {
        top--;
        continue;
      }
      dfsE[top - 1] = nxt[e];
      const v = to[e];
      if (v === par[u]) continue;
      const d = dfsD[top - 1] + 1;
      stack[d] = v;

      if (d >= 2) {
        const s0 = sub0[v];
        const s1 = sub1[v];
        const thresh = s0 * (s0 + tot0) + s1 * (s1 + tot1);
        let lo = 1;
        let hi = d - 1;
        let ansIdx = d;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          const w = stack[mid];
          const val = 2 * (s0 * sub0[w] + s1 * sub1[w]);
          if (val < thresh) {
            ansIdx = mid;
            hi = mid - 1;
          } else {
            lo = mid + 1;
          }
        }
        const anc = stack[ansIdx - 1];
        if (ansIdx < d) {
          const k = BigInt(d - (ansIdx - 1));
          const bs0 = BigInt(s0);
          const bs1 = BigInt(s1);
          const sumSub0 = BigInt(pref0[v] - pref0[anc] - sub0[anc]);
          const sumSub1 = BigInt(pref1[v] - pref1[anc] - sub1[anc]);
          const d0 = bs0 * (2n * sumSub0 + (1n - k) * (bs0 + BigInt(tot0)));
          const d1 = bs1 * (2n * sumSub1 + (1n - k) * (bs1 + BigInt(tot1)));
          const delta = d0 + d1;
          if (delta < bestDelta) bestDelta = delta;
        }
      }

      dfsU[top] = v;
      dfsE[top] = head[v];
      dfsD[top] = d;
      top++;
    }

    out.push((base + bestDelta).toString());
  }
}

solve();
console.log(out.join('\n'));
