const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const MOD = 1000000007;

function mulMod(a, b) {
  const hi = a >>> 15;
  const lo = a & 32767;
  let r = (hi * b) % MOD;
  r = (r * 32768 + lo * b) % MOD;
  return r;
}

function modPow(base, exp) {
  let res = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) res = mulMod(res, base);
    base = mulMod(base, base);
    exp >>= 1;
  }
  return res;
}

function solve() {
  const q = nextInt();
  const k = nextInt();
  const queries = new Int32Array(q);
  let maxN = 0;
  for (let i = 0; i < q; i++) {
    const x = nextInt();
    queries[i] = x;
    if (x > maxN) maxN = x;
  }

  if (maxN < k) {
    console.log(new Array(q).fill(0).join('\n'));
    return;
  }

  const phi = new Int32Array(maxN + 1);
  for (let i = 0; i <= maxN; i++) phi[i] = i;
  for (let i = 2; i <= maxN; i++) {
    if (phi[i] === i) {
      for (let j = i; j <= maxN; j += i) {
        phi[j] -= (phi[j] / i) | 0;
      }
    }
  }

  const fact = new Int32Array(maxN + 1);
  const invFact = new Int32Array(maxN + 1);
  fact[0] = 1;
  for (let i = 1; i <= maxN; i++) fact[i] = mulMod(fact[i - 1], i);
  invFact[maxN] = modPow(fact[maxN], MOD - 2);
  for (let i = maxN - 1; i >= 0; i--) invFact[i] = mulMod(invFact[i + 1], i + 1);

  const nCk = (n, r) => {
    if (r < 0 || r > n) return 0;
    return mulMod(fact[n], mulMod(invFact[r], invFact[n - r]));
  };

  const sum = new Int32Array(maxN + 1);
  const maxD = (maxN / k) | 0;
  for (let d = 1; d <= maxD; d++) {
    const pd = phi[d];
    for (let m = k, idx = k * d; idx <= maxN; m++, idx += d) {
      const add = mulMod(pd, nCk(m - 1, k - 1));
      let v = sum[idx] + add;
      if (v >= MOD) v -= MOD;
      sum[idx] = v;
    }
  }

  for (let i = 1; i <= maxN; i++) {
    let v = sum[i] + sum[i - 1];
    if (v >= MOD) v -= MOD;
    sum[i] = v;
  }

  const out = new Array(q);
  for (let i = 0; i < q; i++) {
    const n = queries[i];
    if (n < k) {
      out[i] = 0;
    } else {
      const denom = nCk(n, k);
      out[i] = mulMod(sum[n], modPow(denom, MOD - 2));
    }
  }
  console.log(out.join('\n'));
}

solve();
