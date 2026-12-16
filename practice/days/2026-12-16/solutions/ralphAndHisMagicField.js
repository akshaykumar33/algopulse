'use strict';

const fs = require('fs');

const MOD = 1000000007n;

function modPow(b, e) {
  let res = 1n;
  b %= MOD;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return res;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 3 || tokens[0] === '') return;
  const n = BigInt(tokens[0]);
  const m = BigInt(tokens[1]);
  const k = BigInt(tokens[2]);
  if (k === -1n && (n & 1n) !== (m & 1n)) {
    console.log(0);
    return;
  }
  const e = ((n - 1n) % (MOD - 1n)) * ((m - 1n) % (MOD - 1n)) % (MOD - 1n);
  console.log(modPow(2n, e).toString());
}

solve();
