const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function solve() {
  if (buf.length === 0) return;
  const n = nextInt();
  const h = nextInt();
  const l = nextInt();
  const r = nextInt();

  let dp = new Int32Array(h).fill(-1);
  let ndp = new Int32Array(h).fill(-1);
  dp[0] = 0;

  for (let i = 0; i < n; i++) {
    const a = nextInt();
    ndp.fill(-1);
    for (let t = 0; t < h; t++) {
      const cur = dp[t];
      if (cur === -1) continue;
      let t1 = t + a;
      if (t1 >= h) t1 -= h;
      const v1 = cur + (t1 >= l && t1 <= r ? 1 : 0);
      if (v1 > ndp[t1]) ndp[t1] = v1;

      let t2 = t + a - 1;
      if (t2 >= h) t2 -= h;
      const v2 = cur + (t2 >= l && t2 <= r ? 1 : 0);
      if (v2 > ndp[t2]) ndp[t2] = v2;
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }

  let ans = 0;
  for (let t = 0; t < h; t++) {
    if (dp[t] > ans) ans = dp[t];
  }
  process.stdout.write(ans + '\n');
}

solve();
