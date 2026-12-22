const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 998244353;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const MAXN = 105;
  const comb = Array.from({ length: MAXN }, () => new Int32Array(MAXN));
  for (let i = 0; i < MAXN; i++) {
    comb[i][0] = 1;
    comb[i][i] = 1;
    for (let j = 1; j < i; j++) {
      let v = comb[i - 1][j - 1] + comb[i - 1][j];
      if (v >= MOD) v -= MOD;
      comb[i][j] = v;
    }
  }
  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const a = new Int8Array(n);
    for (let i = 0; i < n; i++) {
      const v = parseInt(data[ptr++], 10);
      a[i] = v === -1 ? -1 : v ^ ((i >> 1) & 1);
    }
    let dp0 = new Int32Array(n);
    let dp1 = new Int32Array(n);
    if (a[0] === -1) {
      dp0[0] = 1;
      dp1[0] = 1;
    } else if (a[0] === 0) {
      dp0[0] = 1;
    } else {
      dp1[0] = 1;
    }
    for (let i = 1; i < n; i++) {
      const ndp0 = new Int32Array(n);
      const ndp1 = new Int32Array(n);
      const can0 = a[i] === -1 || a[i] === 0;
      const can1 = a[i] === -1 || a[i] === 1;
      for (let k = 0; k < i; k++) {
        const v0 = dp0[k];
        const v1 = dp1[k];
        if (v0 !== 0) {
          if (can0) {
            let t = ndp0[k] + v0;
            if (t >= MOD) t -= MOD;
            ndp0[k] = t;
          }
          if (can1) {
            let t = ndp1[k + 1] + v0;
            if (t >= MOD) t -= MOD;
            ndp1[k + 1] = t;
          }
        }
        if (v1 !== 0) {
          if (can0) {
            let t = ndp0[k + 1] + v1;
            if (t >= MOD) t -= MOD;
            ndp0[k + 1] = t;
          }
          if (can1) {
            let t = ndp1[k] + v1;
            if (t >= MOD) t -= MOD;
            ndp1[k] = t;
          }
        }
      }
      dp0 = ndp0;
      dp1 = ndp1;
    }
    let ans = 0n;
    const modBig = BigInt(MOD);
    for (let k = 0; k < n; k++) {
      let ways = dp0[k] + dp1[k];
      if (ways >= MOD) ways -= MOD;
      if (ways !== 0) {
        ans = (ans + BigInt(ways) * BigInt(comb[n - 1][k])) % modBig;
      }
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
