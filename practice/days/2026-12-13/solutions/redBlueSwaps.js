const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

const MOD = 998244353;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    let rCnt = 0;
    let bCnt = 0;
    for (let i = 0; i < n; i++) {
      const c = parseInt(tokens[ptr++], 10);
      b[i] = c;
      if (c === 0) rCnt++;
      else bCnt++;
    }
    if (rCnt === 0 || bCnt === 0) {
      out.push(1);
      continue;
    }
    const rVal = new Int32Array(rCnt);
    const rPos = new Int32Array(rCnt);
    const bVal = new Int32Array(bCnt);
    const bPos = new Int32Array(bCnt);
    let ri = 0;
    let bi = 0;
    for (let i = 0; i < n; i++) {
      if (b[i] === 0) {
        rVal[ri] = a[i];
        rPos[ri] = i;
        ri++;
      } else {
        bVal[bi] = a[i];
        bPos[bi] = i;
        bi++;
      }
    }

    let dp = new Int32Array(bCnt + 1);
    dp[0] = 1;
    let ndp = new Int32Array(bCnt + 1);

    for (let i = 0; i < rCnt; i++) {
      const rv = rVal[i];
      const rp = rPos[i];
      let lo = 0;
      let hi = bCnt;
      for (let j = 0; j < bCnt; j++) {
        if (bVal[j] > rv) {
          if (bPos[j] < rp) {
            if (j + 1 > lo) lo = j + 1;
          } else {
            if (j < hi) hi = j;
          }
        }
      }
      let pref = 0;
      for (let j = 0; j <= bCnt; j++) {
        pref += dp[j];
        if (pref >= MOD) pref -= MOD;
        ndp[j] = (j >= lo && j <= hi) ? pref : 0;
      }
      const tmp = dp;
      dp = ndp;
      ndp = tmp;
    }

    let ans = 0;
    for (let j = 0; j <= bCnt; j++) {
      ans += dp[j];
      if (ans >= MOD) ans -= MOD;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
