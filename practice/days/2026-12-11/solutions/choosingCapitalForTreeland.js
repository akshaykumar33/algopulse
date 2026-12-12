const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const n = readInt();
  const m = n - 1;
  const head = new Int32Array(n + 1);
  head.fill(-1);
  const to = new Int32Array(2 * m);
  const next = new Int32Array(2 * m);
  const wt = new Uint8Array(2 * m);
  let ec = 0;
  for (let i = 0; i < m; i++) {
    const u = readInt();
    const v = readInt();
    to[ec] = v;
    wt[ec] = 0;
    next[ec] = head[u];
    head[u] = ec++;
    to[ec] = u;
    wt[ec] = 1;
    next[ec] = head[v];
    head[v] = ec++;
  }
  const parent = new Int32Array(n + 1);
  const pwt = new Uint8Array(n + 1);
  const order = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  order[qt++] = 1;
  let rootCost = 0;
  while (qh < qt) {
    const u = order[qh++];
    const pu = parent[u];
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (v !== pu) {
        parent[v] = u;
        pwt[v] = wt[e];
        rootCost += wt[e];
        order[qt++] = v;
      }
    }
  }
  const dp = new Int32Array(n + 1);
  dp[1] = rootCost;
  for (let i = 1; i < n; i++) {
    const v = order[i];
    dp[v] = dp[parent[v]] + (pwt[v] === 0 ? 1 : -1);
  }
  let minVal = n;
  for (let i = 1; i <= n; i++) {
    if (dp[i] < minVal) minVal = dp[i];
  }
  const best = [];
  for (let i = 1; i <= n; i++) {
    if (dp[i] === minVal) best.push(i);
  }
  console.log(minVal + '\n' + best.join(' '));
}

solve();
