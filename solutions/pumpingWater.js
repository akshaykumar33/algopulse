const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const h = new Int32Array(n);
    for (let i = 0; i < n; i++) h[i] = readInt();
    const lc = new Int32Array(n).fill(-1);
    const rc = new Int32Array(n).fill(-1);
    const st = new Int32Array(n);
    let top = -1;
    for (let i = 0; i < n; i++) {
      let last = -1;
      while (top >= 0 && h[st[top]] < h[i]) {
        last = st[top--];
      }
      if (top >= 0) rc[st[top]] = i;
      lc[i] = last;
      st[++top] = i;
    }
    const root = st[0];
    const order = new Int32Array(n);
    let oLen = 0;
    const dfs = new Int32Array(n);
    let dTop = 0;
    dfs[dTop++] = root;
    while (dTop > 0) {
      const u = dfs[--dTop];
      order[oLen++] = u;
      if (lc[u] !== -1) dfs[dTop++] = lc[u];
      if (rc[u] !== -1) dfs[dTop++] = rc[u];
    }
    const dp = new Int32Array(n);
    for (let i = oLen - 1; i >= 0; i--) {
      const u = order[i];
      const l = lc[u];
      const r = rc[u];
      if (l === -1 || r === -1) {
        dp[u] = 1;
      } else {
        dp[u] = 1 + (dp[l] < dp[r] ? dp[l] : dp[r]);
      }
    }
    print(dp[root]);
  }
}

solve();
printAll();
