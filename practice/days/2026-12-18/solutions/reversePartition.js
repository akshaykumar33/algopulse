const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
function nextInt() {
  while (buf[pos] !== 45 && (buf[pos] < 48 || buf[pos] > 57)) pos++;
  let neg = false;
  if (buf[pos] === 45) { neg = true; pos++; }
  let v = 0;
  while (pos < buf.length && buf[pos] >= 48 && buf[pos] <= 57) v = v * 10 + buf[pos++] - 48;
  return neg ? -v : v;
}
const MOD = 1000000007n;
const N = 200005;
const fact = new Array(N), inv = new Array(N);
fact[0] = 1n;
for (let i = 1; i < N; i++) fact[i] = fact[i - 1] * BigInt(i) % MOD;
function pw(b, e) { let r = 1n; b %= MOD; while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; } return r; }
inv[N - 1] = pw(fact[N - 1], MOD - 2n);
for (let i = N - 1; i > 0; i--) inv[i - 1] = inv[i] * BigInt(i) % MOD;
const comb = (a, b) => (b < 0 || b > a ? 0n : fact[a] * inv[b] % MOD * inv[a - b] % MOD);

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt(), m = nextInt(), q = nextInt();
    const P = new Array(n + 1);
    P[0] = 0;
    for (let i = 1; i <= n; i++) P[i] = P[i - 1] + nextInt();
    const S = P[n];
    const mp = new Map();
    for (let k = 1; k < n; k++) {
      const d = P[k] + P[n - k] - S;
      if (!mp.has(d)) mp.set(d, []);
      mp.get(d).push(k);
    }
    const cnt = (val, lo, hi) => {
      if (lo > hi) return 0;
      const arr = mp.get(val);
      if (!arr) return 0;
      const lb = (x) => { let a = 0, b = arr.length; while (a < b) { const c = (a + b) >> 1; if (arr[c] < x) a = c + 1; else b = c; } return a; };
      return lb(hi + 1) - lb(lo);
    };
    const z = cnt(0, 1, n - 1);
    const cache = new Map();
    for (let j = 0; j < q; j++) {
      const i = nextInt(), v = nextInt();
      const l2 = Math.max(1, i), r2 = Math.min(n - 1, n - i);
      const l0 = Math.max(1, n - i + 1), r0 = Math.min(n - 1, i - 1);
      const g = z - cnt(0, l2, r2) - cnt(0, l0, r0) + cnt(-v, l2, r2) + cnt(v, l0, r0);
      if (!cache.has(g)) cache.set(g, comb(g, m - 1).toString());
      out.push(cache.get(g));
    }
  }
  console.log(out.join('\n'));
}

solve();
