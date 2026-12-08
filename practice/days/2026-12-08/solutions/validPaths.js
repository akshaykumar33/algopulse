const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const MOD = 1000000007n;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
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
  const chain = new BigInt64Array(n + 1);
  let ans = 0n;
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    let sum = 0n;
    let sumSq = 0n;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v !== parent[u]) {
        const c = chain[v];
        sum = (sum + c) % MOD;
        sumSq = (sumSq + c * c) % MOD;
      }
    }
    chain[u] = (1n + 2n * sum) % MOD;
    const cross = ((sum * sum - sumSq) % MOD + MOD) % MOD;
    ans = (ans + 1n + sum + cross) % MOD;
  }
  out.push(ans.toString());
}
console.log(out.join('\n'));
