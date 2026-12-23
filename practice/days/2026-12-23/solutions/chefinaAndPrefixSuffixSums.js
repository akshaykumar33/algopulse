const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let sign = 1;
  if (idx < len && data.charCodeAt(idx) === 45) {
    sign = -1;
    idx++;
  }
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num * sign;
}

const MOD = 1000000007;
function mul(a, b) {
  const ah = Math.floor(a / 65536);
  const al = a - ah * 65536;
  const t = (ah * b) % MOD;
  return (t * 65536 + al * b) % MOD;
}

function modPow(a, b) {
  let res = 1;
  let base = a % MOD;
  let e = b;
  while (e > 0) {
    if (e & 1) res = mul(res, base);
    base = mul(base, base);
    e = Math.floor(e / 2);
  }
  return res;
}

const MAXN = 100005;
const fact = new Int32Array(MAXN);
const invFact = new Int32Array(MAXN);
const pow2 = new Int32Array(MAXN);

fact[0] = 1;
pow2[0] = 1;
for (let i = 1; i < MAXN; i++) {
  fact[i] = mul(fact[i - 1], i);
  let p = pow2[i - 1] * 2;
  if (p >= MOD) p -= MOD;
  pow2[i] = p;
}
invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2);
for (let i = MAXN - 2; i >= 0; i--) {
  invFact[i] = mul(invFact[i + 1], i + 1);
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const m = 2 * n;
    const x = new Int32Array(m);
    let total = 0;
    for (let i = 0; i < m; i++) {
      const v = nextInt();
      x[i] = v;
      total += v;
    }
    if (total % (n + 1) !== 0) {
      out.push('0');
      continue;
    }
    const s = total / (n + 1);
    let found = 0;
    const y = new Int32Array(m - 2);
    let yp = 0;
    for (let i = 0; i < m; i++) {
      if (x[i] === s && found < 2) {
        found++;
      } else {
        y[yp++] = x[i];
      }
    }
    if (found < 2) {
      out.push('0');
      continue;
    }
    if (n === 1) {
      out.push('1');
      continue;
    }
    y.sort();
    const pairs = n - 1;
    let ans = fact[pairs];
    let ok = true;
    let l = 0;
    let r = yp - 1;
    while (l < r) {
      const a = y[l];
      const b = y[r];
      if (a + b !== s) {
        ok = false;
        break;
      }
      if (a === b) {
        const cnt = (r - l + 1) >> 1;
        ans = mul(ans, invFact[cnt]);
        break;
      } else {
        let cnt = 0;
        while (l < r && y[l] === a && y[r] === b) {
          cnt++;
          l++;
          r--;
        }
        ans = mul(ans, invFact[cnt]);
        ans = mul(ans, pow2[cnt]);
      }
    }
    out.push(ok ? ans : '0');
  }
  console.log(out.join('\n'));
}

solve();
