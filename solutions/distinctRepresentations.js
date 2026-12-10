const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextToken() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  const start = ptr;
  while (ptr < len && buf.charCodeAt(ptr) > 32) ptr++;
  return buf.slice(start, ptr);
}

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const MOD = 998244353;
const MAXN = 200005;
const dp = new Int32Array(MAXN);
dp[0] = 1;
dp[1] = 1;
dp[2] = 1;
for (let i = 3; i < MAXN; i++) {
  dp[i] = (dp[i - 1] + dp[i - 3]) % MOD;
}

function mul(a, b) {
  return ((a * (b >>> 15)) % MOD * 32768 + a * (b & 32767)) % MOD;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const s = nextToken();
    let ans = 1;
    let run = 0;
    for (let i = 0; i < n - 1; i++) {
      if (s.charCodeAt(i) !== s.charCodeAt(i + 1)) {
        run++;
      } else if (run > 0) {
        ans = mul(ans, dp[run]);
        run = 0;
      }
    }
    if (run > 0) ans = mul(ans, dp[run]);
    print(ans);
  }
}

solve();
printAll();
