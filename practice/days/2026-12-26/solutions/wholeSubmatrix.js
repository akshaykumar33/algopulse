const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

const MOD = 1000000080798150871n;

const isComp = new Uint8Array(1001);
const primes = [];
for (let i = 2; i <= 1000; i++) {
  if (!isComp[i]) {
    primes.push(i);
    for (let j = i * i; j <= 1000; j += i) isComp[j] = 1;
  }
}

function vp(n, p) {
  let c = 0;
  while (n >= p) {
    n = Math.floor(n / p);
    c += n;
  }
  return c;
}

function modPow(base, exp) {
  let res = 1n;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1;
  }
  return res;
}

function nCr(n, r) {
  if (r < 0 || r > n) return 0n;
  if (r === 0 || r === n) return 1n;
  let res = 1n;
  for (let i = 0; i < primes.length; i++) {
    const p = primes[i];
    if (p > n) break;
    const e = vp(n, p) - vp(r, p) - vp(n - r, p);
    if (e > 0) res = (res * modPow(BigInt(p), e)) % MOD;
  }
  return res;
}

const out = [];
const print = (v) => out.push(v);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const N = nextInt();
    const M = nextInt();
    const L = nextInt();
    const K = nextInt();
    const rowMask = new Int32Array(N);
    for (let i = 0; i < N; i++) {
      const s = tokens[ptr++];
      let mask = 0;
      for (let j = 0; j < M; j++) {
        if (s.charCodeAt(j) === 49) mask |= 1 << j;
      }
      rowMask[i] = mask;
    }
    let ans = 0n;
    const lim = 1 << M;
    for (let cm = 1; cm < lim; cm++) {
      let bits = 0;
      for (let j = 0; j < M; j++) if ((cm >> j) & 1) bits++;
      if (bits !== K) continue;
      let cnt = 0;
      for (let i = 0; i < N; i++) {
        if ((rowMask[i] & cm) === cm) cnt++;
      }
      if (cnt >= L) {
        ans = (ans + nCr(cnt, L)) % MOD;
      }
    }
    print(ans.toString());
  }
}

solve();
console.log(out.join('\n'));
