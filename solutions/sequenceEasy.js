const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const MOD = 998244353;
const MAXN = 2005;

function mul(a, b) {
  return ((a * (b >>> 15)) % MOD * 32768 + a * (b & 32767)) % MOD;
}

function modPow(a, e) {
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, a);
    a = mul(a, a);
    e >>= 1;
  }
  return r;
}

const fact = new Int32Array(MAXN);
const invFact = new Int32Array(MAXN);
fact[0] = 1;
for (let i = 1; i < MAXN; i++) fact[i] = mul(fact[i - 1], i);
invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2);
for (let i = MAXN - 2; i >= 0; i--) invFact[i] = mul(invFact[i + 1], i + 1);

function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  return mul(fact[n], mul(invFact[r], invFact[n - r]));
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    let ans = 0;
    for (let m = 0; m < n; m++) {
      let bm = 0;
      if (m < k) {
        bm = nCr(n, m);
      } else {
        const r = n - m + 1;
        for (let j = 0; j * k <= m; j++) {
          const term = mul(nCr(r, j), nCr(m - j * k + r - 1, r - 1));
          if (j & 1) {
            bm -= term;
            if (bm < 0) bm += MOD;
          } else {
            bm += term;
            if (bm >= MOD) bm -= MOD;
          }
        }
      }
      ans = (ans + mul(bm, mul(fact[m], fact[n - m]))) % MOD;
    }
    print(ans);
  }
}

solve();
printAll();
