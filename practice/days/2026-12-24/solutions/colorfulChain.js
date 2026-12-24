const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const MOD = 1000000007;

function mulMod(a, b) {
  const hi = a >>> 15;
  const lo = a & 32767;
  let r = (hi * b) % MOD;
  r = (r * 32768 + lo * b) % MOD;
  return r;
}

function modPow(base, exp) {
  let res = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) res = mulMod(res, base);
    base = mulMod(base, base);
    exp >>= 1;
  }
  return res;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const m = nextInt();
    if (n <= m) {
      out.push(modPow(m, n));
      continue;
    }
    let factM = 1;
    for (let i = 2; i <= m; i++) factM = mulMod(factM, i);

    const arr = new Int32Array(m);
    let total = 0;
    for (let a = 0; a < m; a++) {
      arr[a] = mulMod(factM, m - a);
      total += arr[a];
      if (total >= MOD) total -= MOD;
    }

    let head = 0;
    let add = 0;
    const steps = n - (m + 1);
    const mMinus1 = m - 1;
    for (let i = 0; i < steps; i++) {
      let x = arr[head] + add;
      if (x >= MOD) x -= MOD;
      arr[head] = add === 0 ? 0 : MOD - add;
      add += x;
      if (add >= MOD) add -= MOD;
      head++;
      if (head === m) head = 0;
      total += mulMod(mMinus1, x);
      if (total >= MOD) total -= MOD;
    }
    out.push(total);
  }
}

solve();
console.log(out.join('\n'));
