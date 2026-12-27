const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 3046201;
const MAXS = 3000005;

function powMod(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1;
  }
  return res;
}

const fact = new Int32Array(MAXS);
const invFact = new Int32Array(MAXS);

function init() {
  fact[0] = 1;
  for (let i = 1; i < MAXS; i++) {
    fact[i] = (fact[i - 1] * i) % MOD;
  }
  invFact[MAXS - 1] = powMod(fact[MAXS - 1], MOD - 2);
  for (let i = MAXS - 2; i >= 0; i--) {
    invFact[i] = (invFact[i + 1] * (i + 1)) % MOD;
  }
}

function solve() {
  if (!tokens.length) return;
  init();
  const n = readInt();
  const arr = new Int32Array(n + 1);
  const bit = new Int32Array(n + 1);

  const bitAdd = (i, delta) => {
    for (; i <= n; i += i & -i) bit[i] += delta;
  };
  const bitSum = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
  };

  for (let i = 1; i <= n; i++) {
    arr[i] = readInt();
    bitAdd(i, arr[i]);
  }

  const q = readInt();
  for (let i = 0; i < q; i++) {
    const type = readStr();
    if (type[0] === 'c') {
      const a = readInt();
      const b = readInt();
      bitAdd(a, b - arr[a]);
      arr[a] = b;
    } else {
      const l = readInt();
      const r = readInt();
      const k = r - l + 1;
      const s = bitSum(r) - bitSum(l - 1);
      const qv = (s / k) | 0;
      const rem = s - qv * k;
      let ans = fact[k];
      ans = (ans * invFact[rem]) % MOD;
      ans = (ans * invFact[k - rem]) % MOD;
      ans = (ans * fact[s]) % MOD;
      ans = (ans * powMod(invFact[qv + 1], rem)) % MOD;
      ans = (ans * powMod(invFact[qv], k - rem)) % MOD;
      print(ans);
    }
  }
}

solve();
printAll();
