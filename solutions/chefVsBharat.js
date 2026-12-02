const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX = 100000;
const MOD = 1000000007n;
const A = new Array(MAX + 1);
const pref = new Array(MAX + 1);

function precompute() {
  pref[0] = 0n;
  for (let i = 1; i <= MAX; i++) {
    let x = Math.floor(i / 10);
    let res = i;
    while (x > 0) {
      const d = x % 10;
      res = res * 10 + d;
      x = (x - d) / 10;
    }
    const val = BigInt(res);
    A[i] = val;
    pref[i] = pref[i - 1] + val;
  }
}

function modPow(base, exp) {
  base %= MOD;
  if (base === 0n) return 0n;
  exp %= MOD - 1n;
  let res = 1n;
  while (exp > 0n) {
    if (exp & 1n) res = (res * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return res;
}

function solve() {
  precompute();
  const q = readInt();
  for (let i = 0; i < q; i++) {
    const l = readInt();
    const r = readInt();
    print(modPow(A[l], pref[r] - pref[l]).toString());
  }
}

solve();
printAll();
