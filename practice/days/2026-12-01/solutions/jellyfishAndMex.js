'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;

  function readInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let res = 0;
    while (ptr < len && buf[ptr] > 32) {
      res = res * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return res;
  }

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const cnt = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v <= n) cnt[v]++;
    }

    let mex = 0;
    while (mex <= n && cnt[mex] > 0) mex++;

    if (mex === 0) {
      out.push('0');
      continue;
    }

    const dp = new Int32Array(mex + 1);
    dp[0] = 0;
    for (let u = 1; u <= mex; u++) {
      let best = 2147483647;
      for (let v = 0; v < u; v++) {
        const cost = (cnt[v] - 1) * u + v + dp[v];
        if (cost < best) best = cost;
      }
      dp[u] = best;
    }

    out.push(String(dp[mex]));
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
