const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function mulMod(a, b) {
  return ((((a * (b >>> 15)) % MOD) * 32768) + a * (b & 32767)) % MOD;
}

function powMod(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mulMod(res, b);
    b = mulMod(b, b);
    e = Math.floor(e / 2);
  }
  return res;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  const ns = new Int32Array(T);
  const ms = new Int32Array(T);
  let maxN = 0;
  for (let i = 0; i < T; i++) {
    const n = readInt();
    const m = readInt();
    ns[i] = n;
    ms[i] = m;
    if (n > maxN) maxN = n;
  }

  const fact = new Int32Array(maxN + 1);
  fact[0] = 1;
  for (let i = 1; i <= maxN; i++) {
    fact[i] = mulMod(fact[i - 1], i);
  }

  for (let i = 0; i < T; i++) {
    const n = ns[i];
    const m = ms[i];
    if (m >= 2 * n - 1) {
      print(fact[n]);
      continue;
    }
    if (m <= n) {
      print(0);
      continue;
    }
    const a = m - n;
    const d = n - a;
    const c1 = (d + 1) >> 1;
    const c2 = d >> 1;
    let ans = fact[a];
    ans = mulMod(ans, powMod(a + 1, c1));
    ans = mulMod(ans, powMod(a, c2));
    print(ans);
  }
}

solve();
printAll();
