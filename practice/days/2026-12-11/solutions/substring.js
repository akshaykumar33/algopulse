const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const n = readInt();
  const m = readInt();
  const s = input[ptr++];
  const ch = new Uint8Array(n + 1);
  for (let i = 1; i <= n; i++) {
    ch[i] = s.charCodeAt(i - 1) - 97;
  }
  const head = new Int32Array(n + 1);
  head.fill(-1);
  const to = new Int32Array(m);
  const next = new Int32Array(m);
  const indeg = new Int32Array(n + 1);
  for (let i = 0; i < m; i++) {
    const u = readInt();
    const v = readInt();
    to[i] = v;
    next[i] = head[u];
    head[u] = i;
    indeg[v]++;
  }
  const q = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  for (let i = 1; i <= n; i++) {
    if (indeg[i] === 0) q[qt++] = i;
  }
  while (qh < qt) {
    const u = q[qh++];
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (--indeg[v] === 0) q[qt++] = v;
    }
  }
  if (qt < n) {
    console.log(-1);
    return;
  }
  let ans = 0;
  const dp = new Int32Array(n + 1);
  for (let c = 0; c < 26; c++) {
    dp.fill(0);
    for (let i = 0; i < n; i++) {
      const u = q[i];
      const val = dp[u] + (ch[u] === c ? 1 : 0);
      if (val > ans) ans = val;
      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        if (val > dp[v]) dp[v] = val;
      }
    }
  }
  console.log(ans);
}

solve();
