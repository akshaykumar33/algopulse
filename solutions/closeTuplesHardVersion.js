const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;
const MAXN = 200005;

function mul(a, b) {
  return (((a >>> 15) * b % MOD) * 32768 + (a & 32767) * b) % MOD;
}

function modPow(base, exp) {
  let res = 1;
  while (exp > 0) {
    if (exp & 1) res = mul(res, base);
    base = mul(base, base);
    exp >>>= 1;
  }
  return res;
}

function solve() {
  const fact = new Int32Array(MAXN);
  const invFact = new Int32Array(MAXN);
  fact[0] = 1;
  for (let i = 1; i < MAXN; i++) fact[i] = mul(fact[i - 1], i);
  invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2);
  for (let i = MAXN - 1; i >= 1; i--) invFact[i - 1] = mul(invFact[i], i);

  const cnt = new Int32Array(MAXN);
  const a = new Int32Array(MAXN);

  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const k = readInt();
    cnt.fill(0, 1, n + 1);
    for (let i = 0; i < n; i++) {
      cnt[readInt()]++;
    }
    let idx = 0;
    for (let v = 1; v <= n; v++) {
      let c = cnt[v];
      while (c > 0) {
        a[idx++] = v;
        c--;
      }
    }

    let ans = 0;
    let r = 0;
    const need = m - 1;
    for (let l = 0; l < n; l++) {
      while (r + 1 < n && a[r + 1] - a[l] <= k) r++;
      const avail = r - l;
      if (avail >= need) {
        const ways = mul(fact[avail], mul(invFact[need], invFact[avail - need]));
        ans += ways;
        if (ans >= MOD) ans -= MOD;
      }
    }
    print(ans);
  }
}

solve();
printAll();
