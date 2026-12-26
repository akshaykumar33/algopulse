const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

const MOD = 1000000007n;

function modPow(base, exp, mod) {
  if (mod === 1) return 0;
  if (exp === 0) return 1;
  let res = 1;
  let b = base % mod;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e = Math.floor(e / 2);
  }
  return res;
}

const out = [];
const print = (v) => out.push(v);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const upper = nextInt();
    const d = nextInt();
    const m = nextInt();
    const N = nextInt();
    const freq = new Array(N).fill(0n);
    for (let r = 0; r < N; r++) {
      if (r > upper) break;
      const cnt = BigInt(Math.floor((upper - r) / N) + 1) % MOD;
      const val = modPow(r, d, N);
      freq[val] = (freq[val] + cnt) % MOD;
    }
    let ans = 0n;
    for (let a = 0; a < N; a++) {
      if (freq[a] === 0n) continue;
      for (let b = 0; b < N; b++) {
        if (freq[b] === 0n) continue;
        const c = (m - (a + b) % N + N) % N;
        if (freq[c] === 0n) continue;
        ans = (ans + (freq[a] * freq[b] % MOD) * freq[c]) % MOD;
      }
    }
    print(ans.toString());
  }
}

solve();
console.log(out.join('\n'));
