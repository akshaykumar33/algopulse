const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let sign = 1;
  if (pos < len && buf[pos] === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < len && buf[pos] > 32) {
    res = res * 10 + (buf[pos++] - 48);
  }
  return res * sign;
}

const MOD = 1000000009;
const MAXN = 100000;

function mul(a, b) {
  const ah = (a / 32768) | 0;
  const al = a - ah * 32768;
  const bh = (b / 32768) | 0;
  const bl = b - bh * 32768;
  let r = (ah * bh) % MOD;
  r = (r * 32768 + ah * bl + al * bh) % MOD;
  return (r * 32768 + al * bl) % MOD;
}

function modPow(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mul(res, b);
    b = mul(b, b);
    e >>= 1;
  }
  return res;
}

const fact = new Int32Array(MAXN + 1);
const invFact = new Int32Array(MAXN + 1);
const pow2 = new Int32Array(MAXN + 1);
fact[0] = 1;
pow2[0] = 1;
for (let i = 1; i <= MAXN; i++) {
  fact[i] = mul(fact[i - 1], i);
  let p = pow2[i - 1] * 2;
  if (p >= MOD) p -= MOD;
  pow2[i] = p;
}
invFact[MAXN] = modPow(fact[MAXN], MOD - 2);
for (let i = MAXN - 1; i >= 0; i--) {
  invFact[i] = mul(invFact[i + 1], i + 1);
}

function nCr(n, r) {
  return mul(fact[n], mul(invFact[r], invFact[n - r]));
}

function solve() {
  const T = nextInt();
  const output = [];
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const q = nextInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = nextInt();

    for (let qi = 0; qi < q; qi++) {
      const m = nextInt();
      const cnt = new Int32Array(m);
      for (let i = 0; i < n; i++) {
        let r = arr[i] % m;
        if (r < 0) r += m;
        cnt[r]++;
      }
      let dp = new Int32Array(m);
      let ndp = new Int32Array(m);
      dp[0] = pow2[cnt[0]];

      const ways = new Int32Array(m);
      for (let r = 1; r < m; r++) {
        const c = cnt[r];
        if (c === 0) continue;
        if (c === 1) {
          for (let j = 0; j < m; j++) ndp[j] = dp[j];
          for (let j = 0; j < m; j++) {
            const nj = j + r >= m ? j + r - m : j + r;
            let v = ndp[nj] + dp[j];
            if (v >= MOD) v -= MOD;
            ndp[nj] = v;
          }
          const tmp = dp;
          dp = ndp;
          ndp = tmp;
          continue;
        }
        ways.fill(0);
        let curMod = 0;
        let curC = 1;
        ways[0] = 1;
        const fc = fact[c];
        for (let k = 1; k <= c; k++) {
          curMod += r;
          if (curMod >= m) curMod -= m;
          curC = mul(fc, mul(invFact[k], invFact[c - k]));
          let v = ways[curMod] + curC;
          if (v >= MOD) v -= MOD;
          ways[curMod] = v;
        }
        ndp.fill(0);
        for (let s = 0; s < m; s++) {
          const w = ways[s];
          if (w === 0) continue;
          const wh = (w / 32768) | 0;
          const wl = w - wh * 32768;
          for (let j = 0; j < m; j++) {
            const d = dp[j];
            if (d === 0) continue;
            const dh = (d / 32768) | 0;
            const dl = d - dh * 32768;
            let prod = (dh * wh) % MOD;
            prod = (prod * 32768 + dh * wl + dl * wh) % MOD;
            prod = (prod * 32768 + dl * wl) % MOD;
            const nj = j + s >= m ? j + s - m : j + s;
            let v = ndp[nj] + prod;
            if (v >= MOD) v -= MOD;
            ndp[nj] = v;
          }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
      }
      output.push(dp[0]);
    }
  }
  console.log(output.join('\n'));
}

solve();
