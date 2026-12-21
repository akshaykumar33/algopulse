'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

const INF = 1000000000;

function solve() {
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt();
    const cost = new Int32Array(n * n);
    for (let i = 0; i < k; i++) {
      const x = nextInt();
      const y = nextInt();
      cost[x * n + y]++;
    }
    for (let i = n - 2; i >= 0; i--) {
      const cur = i * n;
      const nxt = (i + 1) * n;
      for (let j = 0; j < n; j++) {
        cost[cur + j] += cost[nxt + j];
      }
    }
    for (let i = 0; i < n; i++) {
      const cur = i * n;
      for (let j = 1; j < n; j++) {
        cost[cur + j] += cost[cur + j - 1];
      }
    }
    const dp = new Int32Array(n * n);
    dp.fill(INF);
    dp[1 * n + 0] = cost[0 * n + 1];
    dp[0 * n + 1] = cost[1 * n + 0];
    for (let m = 1; m < n - 1; m++) {
      const nx = m + 1;
      const nxOff = nx * n;
      const mOff = m * n;
      for (let j = 0; j < m; j++) {
        const v1 = dp[mOff + j];
        if (v1 < INF) {
          const c1 = v1 + cost[mOff + nx];
          if (c1 < dp[nxOff + j]) dp[nxOff + j] = c1;
          const c2 = v1 + cost[nxOff + j];
          if (c2 < dp[mOff + nx]) dp[mOff + nx] = c2;
        }
        const v2 = dp[j * n + m];
        if (v2 < INF) {
          const c3 = v2 + cost[j * n + nx];
          if (c3 < dp[nxOff + m]) dp[nxOff + m] = c3;
          const c4 = v2 + cost[nxOff + m];
          if (c4 < dp[j * n + nx]) dp[j * n + nx] = c4;
        }
      }
    }
    let ans = INF;
    const last = n - 1;
    const lastOff = last * n;
    for (let j = 0; j < last; j++) {
      const a1 = dp[lastOff + j] + cost[lastOff + j];
      if (a1 < ans) ans = a1;
      const a2 = dp[j * n + last] + cost[j * n + last];
      if (a2 < ans) ans = a2;
    }
    out[tc] = ans;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
