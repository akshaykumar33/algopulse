const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 1000003;

function modPow(base, exp) {
  let res = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) res = (res * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1;
  }
  return res;
}

const inv = new Int32Array(105);
for (let i = 1; i <= 100; i++) {
  inv[i] = modPow(i, MOD - 2);
}

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  let n = Number(input[ptr++]);
  const k = Number(input[ptr++]);
  const p = Number(input[ptr++]);

  const g = new Int32Array(p);
  const kMod = k % MOD;
  g[0] = 1;
  let sumG = 1;
  for (let d = 1; d < p; d++) {
    let val = (g[d - 1] * ((kMod + d - 1) % MOD)) % MOD;
    val = (val * inv[d]) % MOD;
    g[d] = val;
    sumG += val;
    if (sumG >= MOD) sumG -= MOD;
  }

  const digits = [];
  if (n === 0) {
    digits.push(0);
  } else {
    while (n > 0) {
      digits.push(n % p);
      n = Math.floor(n / p);
    }
  }

  const len = digits.length;
  const prefG = new Int32Array(p + 1);
  prefG[0] = 0;
  for (let d = 0; d < p; d++) {
    let v = prefG[d] + g[d];
    if (v >= MOD) v -= MOD;
    prefG[d + 1] = v;
  }

  const powS = new Int32Array(len + 1);
  powS[0] = 1;
  for (let i = 1; i <= len; i++) {
    powS[i] = (powS[i - 1] * sumG) % MOD;
  }

  let ans = 0;
  let pref = 1;
  for (let i = len - 1; i >= 0; i--) {
    const a = digits[i];
    if (a > 0) {
      const add = (((pref * prefG[a]) % MOD) * powS[i]) % MOD;
      ans += add;
      if (ans >= MOD) ans -= MOD;
    }
    pref = (pref * g[a]) % MOD;
  }
  ans += pref;
  if (ans >= MOD) ans -= MOD;

  out.push(ans);
}

console.log(out.join('\n'));
