const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;
const MAXN = 200005;

function modPow(base, exp) {
  let res = 1n;
  let b = BigInt(base) % BigInt(MOD);
  let e = BigInt(exp);
  const m = BigInt(MOD);
  while (e > 0n) {
    if (e & 1n) res = (res * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return Number(res);
}

function mulMod(a, b) {
  return Number((BigInt(a) * BigInt(b)) % BigInt(MOD));
}

const pow2 = new Int32Array(MAXN);
const fact = new Int32Array(MAXN);
const invFact = new Int32Array(MAXN);

pow2[0] = 1;
fact[0] = 1;
for (let i = 1; i < MAXN; i++) {
  pow2[i] = (pow2[i - 1] * 2) % MOD;
  fact[i] = mulMod(fact[i - 1], i);
}
invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2);
for (let i = MAXN - 2; i >= 0; i--) {
  invFact[i] = mulMod(invFact[i + 1], i + 1);
}

function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  return mulMod(fact[n], mulMod(invFact[r], invFact[n - r]));
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = readInt();

    const state = new Int8Array(n + 1);
    const cycLens = [];
    for (let i = 1; i <= n; i++) {
      if (state[i] !== 0) continue;
      let u = i;
      const path = [];
      while (state[u] === 0) {
        state[u] = 1;
        path.push(u);
        u = a[u];
      }
      if (state[u] === 1) {
        let len = 0;
        for (let j = path.length - 1; j >= 0; j--) {
          len++;
          if (path[j] === u) break;
        }
        cycLens.push(len);
      }
      for (let j = 0; j < path.length; j++) {
        state[path[j]] = 2;
      }
    }

    const m = cycLens.length;
    let sumL = 0;
    for (let i = 0; i < m; i++) sumL += cycLens[i];
    const treeNodes = n - sumL;

    const valid = pow2[n - m];
    const invalid = (pow2[n] - valid + MOD) % MOD;
    let ans = (MOD - invalid) % MOD;

    if (treeNodes > 0) {
      ans = (ans + mulMod(treeNodes % MOD, pow2[n - m - 1])) % MOD;
    }

    for (let i = 0; i < m; i++) {
      const len = cycLens[i];
      let sCyc = 0;
      for (let k = 0; k < len; k++) {
        const w = k < len - k ? k : len - k;
        if (w === 0) continue;
        sCyc = (sCyc + mulMod(nCr(len - 1, k), w)) % MOD;
      }
      const mult = pow2[n - m - len + 1];
      ans = (ans + mulMod(sCyc, mult)) % MOD;
    }

    print(ans);
  }
}

solve();
printAll();
