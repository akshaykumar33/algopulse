const fs = require('fs');

function mulMod(a, b, mod) {
  const hi = a >> 15;
  const lo = a & 32767;
  return (((((hi * b) % mod) * 32768) % mod) + lo * b) % mod;
}

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let pos = 0;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) { v = v * 10 + (buf[pos] - 48); pos++; }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const MOD = 1000000007;
  const NMAX = 1000000;
  const ans = new Int32Array(NMAX + 1);
  ans[0] = 1;
  let fact = 1;
  for (let i = 1; i <= NMAX; i++) {
    fact = mulMod(fact, i, MOD);
    ans[i] = mulMod(ans[i - 1], fact, MOD);
  }
  const T = nextInt();
  const out = new Array(T);
  for (let t = 0; t < T; t++) {
    out[t] = ans[nextInt()];
  }
  console.log(out.join('\n'));
}

solve();
