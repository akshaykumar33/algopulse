const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const MOD = 998244353;
function mul(a, b) {
  const a0 = a & 65535;
  const a1 = a >>> 16;
  return (((a1 * b) % MOD) * 65536 + a0 * b) % MOD;
}

const MAXN = 100005;
const pow2 = new Int32Array(MAXN);
pow2[0] = 1;
for (let i = 1; i < MAXN; i++) {
  let v = pow2[i - 1] * 2;
  if (v >= MOD) v -= MOD;
  pow2[i] = v;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  const freq = new Int32Array(MAXN);
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    for (let i = 0; i <= n + 1; i++) freq[i] = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      if (v <= n) freq[v]++;
    }
    let ans = 0;
    let waysPrev = 1;
    let rem = n;
    for (let m = 1; m <= n + 1; m++) {
      const fm = freq[m];
      rem -= fm;
      const contrib = mul(mul(m, waysPrev), pow2[rem]);
      ans += contrib;
      if (ans >= MOD) ans -= MOD;
      if (fm === 0) break;
      const ch = (pow2[fm] - 1 + MOD) % MOD;
      waysPrev = mul(waysPrev, ch);
    }
    print(ans);
  }
}

solve();
printAll();
