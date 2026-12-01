'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const t = +s[ptr++];
  const byPop = Array.from({ length: 17 }, () => []);
  for (let m = 0; m < 65536; m++) {
    let c = 0;
    let x = m;
    while (x) {
      x &= x - 1;
      c++;
    }
    byPop[c].push(m);
  }
  const dp = new Float64Array(65536);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +s[ptr++];
    const p = new Array(n);
    const a = new Array(n);
    const b = new Array(n);
    for (let i = 0; i < n; i++) {
      p[i] = +s[ptr++] / 100;
      a[i] = +s[ptr++] - 1;
      b[i] = +s[ptr++] - 1;
    }
    if (n > 16) {
      out.push('0.000000000');
      continue;
    }
    dp[0] = 1;
    for (let i = 0; i < n; i++) {
      const curMasks = byPop[i];
      const nextMasks = byPop[i + 1];
      for (let j = 0; j < nextMasks.length; j++) dp[nextMasks[j]] = 0;
      const ba = 1 << a[i];
      const bb = 1 << b[i];
      const pa = p[i];
      const pb = 1 - pa;
      for (let j = 0; j < curMasks.length; j++) {
        const mask = curMasks[j];
        const v = dp[mask];
        if (v === 0) continue;
        if ((mask & ba) === 0) dp[mask | ba] += v * pa;
        if ((mask & bb) === 0) dp[mask | bb] += v * pb;
      }
    }
    let ans = 0;
    const finalMasks = byPop[n];
    for (let j = 0; j < finalMasks.length; j++) ans += dp[finalMasks[j]];
    out.push(ans.toFixed(9));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
