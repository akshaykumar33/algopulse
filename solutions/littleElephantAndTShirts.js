const fs = require('fs');
const lines = fs
  .readFileSync(0, 'utf8')
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l.length > 0);
let lPtr = 0;

const MOD = 1000000007;
const out = [];

function solve() {
  const T = parseInt(lines[lPtr++], 10);
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(lines[lPtr++], 10);
    const owners = new Array(101);
    for (let id = 1; id <= 100; id++) owners[id] = [];

    for (let p = 0; p < n; p++) {
      const parts = lines[lPtr++].split(/\s+/);
      for (let j = 0; j < parts.length; j++) {
        const id = parseInt(parts[j], 10);
        owners[id].push(p);
      }
    }

    const full = (1 << n) - 1;
    const dp = new Int32Array(1 << n);
    dp[0] = 1;

    for (let id = 1; id <= 100; id++) {
      const list = owners[id];
      if (list.length === 0) continue;
      for (let mask = full; mask >= 0; mask--) {
        const cur = dp[mask];
        if (cur === 0) continue;
        for (let j = 0; j < list.length; j++) {
          const bit = 1 << list[j];
          if ((mask & bit) === 0) {
            const nm = mask | bit;
            let v = dp[nm] + cur;
            if (v >= MOD) v -= MOD;
            dp[nm] = v;
          }
        }
      }
    }

    out.push(dp[full]);
  }
}

solve();
console.log(out.join('\n'));
