const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readBig = () => BigInt(tokens[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function powMod(base, exp, mod) {
  let res = 1;
  let b = base % mod;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1;
  }
  return res;
}

function geomSum(a, count, mod) {
  let sum = 0;
  let curSum = 1;
  let curPow = a % mod;
  let e = count;
  while (e > 0n) {
    if (e & 1n) {
      sum = (sum * curPow + curSum) % mod;
    }
    curSum = (curSum * (curPow + 1)) % mod;
    curPow = (curPow * curPow) % mod;
    e >>= 1n;
  }
  return sum;
}

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readBig();
    const m = readInt();
    if (m === 1) {
      print(0);
      continue;
    }
    const mb = BigInt(m);
    const fullCycles = n / mb;
    const rem = Number(n % mb);
    const fullSum = geomSum(1, fullCycles, m);
    let ans = 0;
    let gFull = -1;
    let gPlus = -1;
    const limit = n < mb ? Number(n) : m - 1;
    for (let r = 1; r <= limit; r++) {
      const cnt = r <= rem ? fullCycles + 1n : fullCycles;
      if (cnt === 0n) continue;
      const rr = powMod(r, r, m);
      const rm = powMod(r, m, m);
      const g = geomSum(rm, cnt, m);
      ans = (ans + rr * g) % m;
    }
    print(ans);
  }
}

solve();
printAll();
