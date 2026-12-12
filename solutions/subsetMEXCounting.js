const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;
const MAXF = 400005;

function mul(a, b) {
  return (((a >>> 15) * b) % MOD * 32768 + (a & 32767) * b) % MOD;
}

function modPow(a, e) {
  let res = 1;
  let base = a % MOD;
  while (e > 0) {
    if (e & 1) res = mul(res, base);
    base = mul(base, base);
    e >>>= 1;
  }
  return res;
}

const fact = new Int32Array(MAXF);
const invFact = new Int32Array(MAXF);
fact[0] = 1;
for (let i = 1; i < MAXF; i++) fact[i] = mul(fact[i - 1], i);
invFact[MAXF - 1] = modPow(fact[MAXF - 1], MOD - 2);
for (let i = MAXF - 2; i >= 0; i--) invFact[i] = mul(invFact[i + 1], i + 1);

function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  return mul(fact[n], mul(invFact[r], invFact[n - r]));
}

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const total = nCr(2 * n, n);
    const ans = new Int32Array(n);
    for (let m = 1; m <= n; m++) {
      let val = total - nCr(2 * n - 1 - m, n) - nCr(n + m - 1, n);
      val %= MOD;
      if (val < 0) val += MOD;
      ans[m - 1] = val;
    }
    print(ans.join(' '));
  }
}

solve();
printAll();
