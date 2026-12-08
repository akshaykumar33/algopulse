const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const MOD = 1000000007n;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const x = BigInt(data[ptr++]);
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * (n - 1));
  const nxt = new Int32Array(2 * (n - 1));
  let ep = 0;
  for (let i = 0; i < n - 1; i++) {
    const u = +data[ptr++];
    const v = +data[ptr++];
    to[ep] = v; nxt[ep] = head[u]; head[u] = ep++;
    to[ep] = u; nxt[ep] = head[v]; head[v] = ep++;
  }
  const parent = new Int32Array(n + 1);
  const order = new Int32Array(n);
  let qh = 0, qt = 0;
  order[qt++] = 1;
  while (qh < qt) {
    const u = order[qh++];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v !== parent[u]) {
        parent[v] = u;
        order[qt++] = v;
      }
    }
  }
  const dpExact = new Float64Array(n + 1);
  const logDp = new Float64Array(n + 1);
  const dpMod = new Int32Array(n + 1);
  const M = 1000000007;
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const ch = [];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v !== parent[u]) ch.push(v);
    }
    if (ch.length === 0) {
      dpExact[u] = 1;
      logDp[u] = 0;
      dpMod[u] = 1;
      continue;
    }
    ch.sort((a, b) => {
      if (dpExact[a] <= 1e14 && dpExact[b] <= 1e14) return dpExact[b] - dpExact[a];
      return logDp[b] - logDp[a];
    });
    let modSum = 1;
    let exSum = 1;
    let over = false;
    const maxLog = logDp[ch[0]];
    let scaledSum = Math.exp(-maxLog);
    for (let j = 0; j < ch.length; j++) {
      const v = ch[j];
      const mult = j + 1;
      modSum = (modSum + mult * dpMod[v]) % M;
      if (!over) {
        exSum += mult * dpExact[v];
        if (exSum > 1e14) over = true;
      }
      scaledSum += mult * Math.exp(logDp[v] - maxLog);
    }
    dpMod[u] = modSum;
    dpExact[u] = over ? 1e15 : exSum;
    logDp[u] = over ? maxLog + Math.log(scaledSum) : Math.log(exSum);
  }
  out.push(((BigInt(dpMod[1]) * x) % MOD).toString());
}
console.log(out.join('\n'));
