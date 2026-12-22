const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const ls = data[ptr++];
    const rs = data[ptr++];
    const len = ls.length;
    let dp = [1e9, 1e9, 1e9, 0];
    for (let i = 0; i < len; i++) {
      const ld = ls.charCodeAt(i) - 48;
      const rd = rs.charCodeAt(i) - 48;
      const ndp = [1e9, 1e9, 1e9, 1e9];
      for (let mask = 0; mask < 4; mask++) {
        const cur = dp[mask];
        if (cur >= 1e9) continue;
        const tL = (mask & 2) !== 0;
        const tR = (mask & 1) !== 0;
        const lo = tL ? ld : 0;
        const hi = tR ? rd : 9;
        for (let d = lo; d <= hi; d++) {
          const nL = tL && d === ld;
          const nR = tR && d === rd;
          const nmask = (nL ? 2 : 0) | (nR ? 1 : 0);
          const cost = cur + (d === ld ? 1 : 0) + (d === rd ? 1 : 0);
          if (cost < ndp[nmask]) ndp[nmask] = cost;
        }
      }
      dp = ndp;
    }
    let ans = dp[0];
    for (let i = 1; i < 4; i++) {
      if (dp[i] < ans) ans = dp[i];
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
