const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextInt() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    let val = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      val = val * 10 + (c - 48);
      ptr++;
    }
    return val;
  }

  const t = nextInt();
  const k = nextInt();
  const MOD = 1000000007;
  const MAX = 100000;
  const dp = new Int32Array(MAX + 1);
  const pref = new Int32Array(MAX + 1);
  dp[0] = 1;
  for (let i = 1; i <= MAX; i++) {
    let v = dp[i - 1];
    if (i >= k) {
      v += dp[i - k];
      if (v >= MOD) v -= MOD;
    }
    dp[i] = v;
    let p = pref[i - 1] + v;
    if (p >= MOD) p -= MOD;
    pref[i] = p;
  }

  const out = [];
  for (let i = 0; i < t; i++) {
    const a = nextInt();
    const b = nextInt();
    let ans = pref[b] - pref[a - 1];
    if (ans < 0) ans += MOD;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
