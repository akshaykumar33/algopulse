const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const MOD = 1000000007;

function mulMod(a, b) {
  const aHi = a >>> 15;
  const aLo = a & 32767;
  const t = (aHi * b) % MOD;
  return (aLo * b + ((t * 32768) % MOD)) % MOD;
}

function modPow(a, e) {
  let res = 1;
  let base = a % MOD;
  while (e > 0) {
    if (e & 1) res = mulMod(res, base);
    base = mulMod(base, base);
    e >>= 1;
  }
  return res;
}

const out = [];

function solve() {
  const N = nextInt();
  const C = nextInt();
  const M = nextInt();
  const A = new Int32Array(N);
  const W = new Int32Array(N);
  let best = 0;
  for (let i = 0; i < N; i++) {
    A[i] = nextInt();
    W[i] = nextInt();
    if (W[i] * A[best] < W[best] * A[i]) {
      best = i;
    }
  }
  const ab = A[best];
  const wb = W[best];
  const limit = C * C;
  const INF = 1e18;
  const dp = new Float64Array(limit + 1);
  dp.fill(INF);
  dp[0] = 0;
  for (let i = 0; i < N; i++) {
    const ai = A[i];
    const wi = W[i];
    for (let v = ai; v <= limit; v++) {
      const cand = dp[v - ai] + wi;
      if (cand < dp[v]) dp[v] = cand;
    }
  }
  const invAb = modPow(ab, MOD - 2);
  const wbMod = wb % MOD;
  const baseLimit = (ab - 1) * C;
  const baseOff = baseLimit % ab;

  for (let q = 0; q < M; q++) {
    while (idx < len && data.charCodeAt(idx) <= 32) idx++;
    const start = idx;
    while (idx < len && data.charCodeAt(idx) > 32) idx++;
    const qLen = idx - start;
    if (qLen <= 6) {
      let val = 0;
      for (let i = start; i < idx; i++) val = val * 10 + (data.charCodeAt(i) - 48);
      if (val <= limit) {
        out.push(dp[val] >= INF ? -1 : dp[val] % MOD);
        continue;
      }
    }
    let remMod = 0;
    let remAb = 0;
    for (let i = start; i < idx; i++) {
      const d = data.charCodeAt(i) - 48;
      remMod = (remMod * 10 + d) % MOD;
      remAb = (remAb * 10 + d) % ab;
    }
    let diff = remAb - baseOff;
    if (diff < 0) diff += ab;
    const target = baseLimit + diff;
    if (dp[target] >= INF) {
      out.push(-1);
    } else {
      let qMinusT = remMod - (target % MOD);
      if (qMinusT < 0) qMinusT += MOD;
      const kMod = mulMod(qMinusT, invAb);
      const ans = (dp[target] % MOD + mulMod(kMod, wbMod)) % MOD;
      out.push(ans);
    }
  }
}

solve();
console.log(out.join('\n'));
