const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const MOD = 998244353n;
const fact = new Array(55);
fact[0] = 1n;
for (let i = 1; i <= 50; i++) {
  fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
}

const invFact = new Array(55);
function modPow(a, e) {
  let r = 1n;
  a %= MOD;
  while (e > 0n) {
    if (e & 1n) r = (r * a) % MOD;
    a = (a * a) % MOD;
    e >>= 1n;
  }
  return r;
}
invFact[50] = modPow(fact[50], MOD - 2n);
for (let i = 49; i >= 0; i--) {
  invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;
}

const out = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let sum = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
      sum += a[i];
    }
    const q = Math.floor(sum / n);
    const r = sum % n;
    let cntBig = 0;
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (a[i] > q + 1) {
        ok = false;
        break;
      }
      if (a[i] === q + 1) cntBig++;
    }
    if (!ok || cntBig > r) {
      out.push('0');
      continue;
    }
    const ans = (((fact[r] * invFact[r - cntBig]) % MOD) * fact[n - cntBig]) % MOD;
    out.push(ans.toString());
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
