const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const MOD = 1000000007;

function mul(a, b) {
  const ah = (a / 32768) | 0;
  const al = a - ah * 32768;
  const bh = (b / 32768) | 0;
  const bl = b - bh * 32768;
  let r = (ah * bh) % MOD;
  r = (r * 32768 + ah * bl + al * bh) % MOD;
  return (r * 32768 + al * bl) % MOD;
}

function solve() {
  const N = readInt();
  const K = readInt() % MOD;
  const A = readInt() % MOD;
  const B = readInt() % MOD;

  if (N === 1) {
    console.log(K);
    return;
  }
  const d1 = K;
  const d2 = (mul(A, K) + mul(B, mul(K, K))) % MOD;
  if (N === 2) {
    console.log(d2);
    return;
  }

  const inv = new Int32Array(N + 1);
  inv[1] = 1;
  for (let i = 2; i <= N; i++) {
    inv[i] = mul(MOD - Math.floor(MOD / i), inv[MOD % i]);
  }

  const C1 = (A + mul(2, mul(B, K))) % MOD;
  const C2 = mul(A, A);
  const C1x2 = (C1 * 2) % MOD;

  let c1Term = (C1 * 3) % MOD;
  let c2Term = 0;
  let prev2 = d1;
  let prev1 = d2;
  for (let n = 2; n < N; n++) {
    let ah = (c1Term / 32768) | 0;
    let al = c1Term - ah * 32768;
    let bh = (prev1 / 32768) | 0;
    let bl = prev1 - bh * 32768;
    let t1 = (ah * bh) % MOD;
    t1 = (t1 * 32768 + ah * bl + al * bh) % MOD;
    t1 = (t1 * 32768 + al * bl) % MOD;

    ah = (c2Term / 32768) | 0;
    al = c2Term - ah * 32768;
    bh = (prev2 / 32768) | 0;
    bl = prev2 - bh * 32768;
    let t2 = (ah * bh) % MOD;
    t2 = (t2 * 32768 + ah * bl + al * bh) % MOD;
    t2 = (t2 * 32768 + al * bl) % MOD;

    let num = t1 - t2;
    if (num < 0) num += MOD;

    const iv = inv[n + 1];
    ah = (num / 32768) | 0;
    al = num - ah * 32768;
    bh = (iv / 32768) | 0;
    bl = iv - bh * 32768;
    let cur = (ah * bh) % MOD;
    cur = (cur * 32768 + ah * bl + al * bh) % MOD;
    cur = (cur * 32768 + al * bl) % MOD;

    prev2 = prev1;
    prev1 = cur;
    c1Term += C1x2;
    if (c1Term >= MOD) c1Term -= MOD;
    c2Term += C2;
    if (c2Term >= MOD) c2Term -= MOD;
  }
  console.log(prev1);
}

solve();
