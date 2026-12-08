const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function modPow(base, exp, mod) {
  let res = 1n;
  let b = BigInt(base) % mod;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1;
  }
  return res;
}

function solve() {
  if (!toks[0]) return;
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  const n = parseInt(toks[ptr++], 10);
  const pref = new Int32Array((n + 1) * 25);
  const expTable = Array.from({ length: 101 }, () => []);
  for (let x = 2; x <= 100; x++) {
    let cur = x;
    for (let p = 0; p < 25; p++) {
      let c = 0;
      while (cur % primes[p] === 0) {
        c++;
        cur = (cur / primes[p]) | 0;
      }
      if (c > 0) expTable[x].push([p, c]);
    }
  }
  for (let i = 1; i <= n; i++) {
    const baseOff = i * 25;
    const prevOff = (i - 1) * 25;
    for (let p = 0; p < 25; p++) pref[baseOff + p] = pref[prevOff + p];
    const x = parseInt(toks[ptr++], 10);
    const fac = expTable[x];
    for (let j = 0; j < fac.length; j++) {
      pref[baseOff + fac[j][0]] += fac[j][1];
    }
  }
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const l = parseInt(toks[ptr++], 10);
    const r = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    if (m === 1) {
      out.push(0);
      continue;
    }
    const mb = BigInt(m);
    const rOff = r * 25;
    const lOff = (l - 1) * 25;
    let ans = 1n;
    for (let p = 0; p < 25; p++) {
      const e = pref[rOff + p] - pref[lOff + p];
      if (e > 0) ans = (ans * modPow(primes[p], e, mb)) % mb;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
