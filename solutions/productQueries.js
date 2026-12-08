const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
const INF = 1000000000;
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const has = new Uint8Array(n + 1);
  for (let i = 0; i < n; i++) has[+data[ptr++]] = 1;
  const dp = new Int32Array(n + 1).fill(INF);
  if (has[1]) dp[1] = 1;
  const vals = [];
  for (let v = 2; v <= n; v++) {
    if (has[v]) {
      dp[v] = 1;
      vals.push(v);
    }
  }
  for (let vi = 0; vi < vals.length; vi++) {
    const v = vals[vi];
    const lim = Math.floor(n / v);
    for (let i = 2; i <= lim; i++) {
      const c = dp[i] + 1;
      if (c < dp[i * v]) dp[i * v] = c;
    }
  }
  const line = new Array(n);
  for (let i = 1; i <= n; i++) line[i - 1] = dp[i] >= INF ? -1 : dp[i];
  out.push(line.join(' '));
}
console.log(out.join('\n'));
