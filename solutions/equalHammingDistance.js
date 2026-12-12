'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;

function readInt() {
  const n = input.length;
  while (pos < n && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= n) return 0;
  let sign = 1;
  if (input.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < n) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res * sign;
}

function readToken() {
  const n = input.length;
  while (pos < n && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= n) return '';
  const start = pos;
  while (pos < n && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007n;
const MOD_NUM = 1000000007;
const MAXN = 200000;
const fact = new Int32Array(MAXN + 1);
const invFact = new Int32Array(MAXN + 1);
const pow2 = new Int32Array(MAXN + 1);

function modPow(base, exp) {
  let res = 1n;
  let b = base % MOD;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return res;
}

function precompute() {
  fact[0] = 1;
  pow2[0] = 1;
  for (let i = 1; i <= MAXN; i++) {
    fact[i] = Number((BigInt(fact[i - 1]) * BigInt(i)) % MOD);
    pow2[i] = (pow2[i - 1] * 2) % MOD_NUM;
  }
  invFact[MAXN] = Number(modPow(BigInt(fact[MAXN]), MOD - 2n));
  for (let i = MAXN; i >= 1; i--) {
    invFact[i - 1] = Number((BigInt(invFact[i]) * BigInt(i)) % MOD);
  }
}

function solve() {
  precompute();
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = readToken();
    const b = readToken();
    let d = 0;
    for (let i = 0; i < n; i++) {
      if (a.charCodeAt(i) !== b.charCodeAt(i)) d++;
    }
    if (d & 1) {
      print(0);
    } else {
      const h = d >>> 1;
      const s = n - d;
      const comb = (BigInt(fact[d]) * BigInt(invFact[h]) % MOD) * BigInt(invFact[h]) % MOD;
      const ans = (comb * BigInt(pow2[s])) % MOD;
      print(Number(ans));
    }
  }
}

solve();
printAll();
