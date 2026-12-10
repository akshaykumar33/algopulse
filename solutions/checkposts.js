const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function solve() {
  if (buf.length === 0) return;
  const n = nextInt();
  const cost = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    cost[i] = nextInt();
  }
  const m = nextInt();
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(m);
  const nxt = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    const u = nextInt();
    const v = nextInt();
    to[i] = v;
    nxt[i] = head[u];
    head[u] = i;
  }

  const dfn = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const inStk = new Uint8Array(n + 1);
  const sccStk = new Int32Array(n + 1);
  const dfsStk = new Int32Array(n + 1);
  const curEdge = new Int32Array(head);

  let sccTop = 0;
  let dfsTop = 0;
  let timer = 0;
  let totalCost = 0;
  let totalWays = 1;
  const MOD = 1000000007;

  for (let s = 1; s <= n; s++) {
    if (dfn[s] !== 0) continue;
    dfn[s] = low[s] = ++timer;
    inStk[s] = 1;
    sccStk[sccTop++] = s;
    dfsStk[dfsTop++] = s;

    while (dfsTop > 0) {
      const u = dfsStk[dfsTop - 1];
      const e = curEdge[u];
      if (e !== -1) {
        curEdge[u] = nxt[e];
        const v = to[e];
        if (dfn[v] === 0) {
          dfn[v] = low[v] = ++timer;
          inStk[v] = 1;
          sccStk[sccTop++] = v;
          dfsStk[dfsTop++] = v;
        } else if (inStk[v]) {
          if (dfn[v] < low[u]) low[u] = dfn[v];
        }
      } else {
        dfsTop--;
        if (dfsTop > 0) {
          const p = dfsStk[dfsTop - 1];
          if (low[u] < low[p]) low[p] = low[u];
        }
        if (low[u] === dfn[u]) {
          let minC = 2000000000;
          let cnt = 0;
          while (true) {
            const x = sccStk[--sccTop];
            inStk[x] = 0;
            const c = cost[x];
            if (c < minC) {
              minC = c;
              cnt = 1;
            } else if (c === minC) {
              cnt++;
            }
            if (x === u) break;
          }
          totalCost += minC;
          totalWays = (totalWays * cnt) % MOD;
        }
      }
    }
  }

  process.stdout.write(totalCost + ' ' + totalWays + '\n');
}

solve();
