const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 998244353n;

function modPow(base, exp) {
  let res = 1n;
  base %= MOD;
  while (exp > 0n) {
    if (exp & 1n) res = (res * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return res;
}

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = BigInt(input[ptr++]);
  const m = BigInt(input[ptr++]);
  const total = m + 1n;
  let ans = 0n;

  for (let b = 0n; b < 30n; b++) {
    const half = 1n << b;
    const period = half << 1n;
    const full = total / period;
    const rem = total % period;
    const cnt = full * half + (rem > half ? rem - half : 0n);
    if (cnt === 0n) continue;
    const ways = modPow(cnt, n);
    ans = (ans + ((half % MOD) * ways) % MOD) % MOD;
  }

  out.push(ans.toString());
}

console.log(out.join('\n'));
