const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);

const MOD = 1000000007;

function mulMod(a, b) {
  const bHi = b >>> 15;
  const bLo = b & 32767;
  const pHi = (a * bHi) % MOD;
  return (pHi * 32768 + a * bLo) % MOD;
}

function polyMul(a, b, n) {
  const res = new Float64Array(n + 1);
  const bHi = new Int32Array(n + 1);
  const bLo = new Int32Array(n + 1);
  for (let j = 0; j <= n; j++) {
    bHi[j] = b[j] >>> 15;
    bLo[j] = b[j] & 32767;
  }
  const hiAcc = new Float64Array(n + 1);
  const loAcc = new Float64Array(n + 1);
  for (let i = 0; i <= n; i++) {
    const ai = a[i];
    if (ai === 0) continue;
    const lim = n - i;
    for (let j = 0; j <= lim; j++) {
      hiAcc[i + j] += ai * bHi[j];
      loAcc[i + j] += ai * bLo[j];
    }
    if ((i & 127) === 127) {
      for (let k = 0; k <= n; k++) {
        hiAcc[k] %= MOD;
        loAcc[k] %= MOD;
      }
    }
  }
  for (let k = 0; k <= n; k++) {
    const h = hiAcc[k] % MOD;
    const l = loAcc[k] % MOD;
    res[k] = (h * 32768 + l) % MOD;
  }
  return res;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const m = nextInt();
    const n = nextInt();
    const x = nextInt();
    const d = nextInt();
    const coef = new Float64Array(d + 1);
    for (let i = 0; i <= d; i++) coef[i] = nextInt();

    let base = new Float64Array(n + 1);
    let cur = 0;
    for (let k = 0; k <= n; k++) {
      let val = 0;
      for (let i = d; i >= 0; i--) {
        val = (mulMod(val, cur) + coef[i]) % MOD;
      }
      base[k] = val;
      cur += x;
      if (cur >= MOD) cur -= MOD;
    }

    let res = new Float64Array(n + 1);
    res[0] = 1;
    let exp = m;
    while (exp > 0) {
      if (exp & 1) res = polyMul(res, base, n);
      exp >>= 1;
      if (exp > 0) base = polyMul(base, base, n);
    }
    out.push(res[n]);
  }
  console.log(out.join('\n'));
}

solve();
