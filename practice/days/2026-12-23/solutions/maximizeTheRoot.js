const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const a = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = Number(data[ptr++]);
  const head = new Int32Array(n + 1);
  head.fill(-1);
  const to = new Int32Array(n);
  const next = new Int32Array(n);
  let ec = 0;
  for (let i = 2; i <= n; i++) {
    const p = Number(data[ptr++]);
    to[ec] = i;
    next[ec] = head[p];
    head[p] = ec++;
  }
  const order = new Int32Array(n);
  let tail = 0;
  order[tail++] = 1;
  for (let i = 0; i < tail; i++) {
    const u = order[i];
    for (let e = head[u]; e !== -1; e = next[e]) {
      order[tail++] = to[e];
    }
  }
  const dp = new Float64Array(n + 1);
  for (let i = tail - 1; i >= 0; i--) {
    const u = order[i];
    if (head[u] === -1) {
      dp[u] = a[u];
      continue;
    }
    let mn = Infinity;
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (dp[v] < mn) mn = dp[v];
    }
    if (u === 1) {
      dp[u] = a[u] + mn;
    } else if (a[u] >= mn) {
      dp[u] = mn;
    } else {
      dp[u] = Math.floor((a[u] + mn) / 2);
    }
  }
  out.push(dp[1]);
}

console.log(out.join('\n'));
