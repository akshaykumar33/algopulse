const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 1000000007;
  const n = readInt();
  const a = new Int32Array(n);
  let maxA = 1;
  for (let i = 0; i < n; i++) {
    const v = readInt();
    a[i] = v;
    if (v > maxA) maxA = v;
  }
  const spf = new Int32Array(maxA + 1);
  for (let i = 2; i <= maxA; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i * i <= maxA) {
        for (let j = i * i; j <= maxA; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const dp = new Int32Array(n + 1);
  dp[0] = 1;
  const divs = new Int32Array(256);
  for (let i = 0; i < n; i++) {
    let v = a[i];
    let dlen = 1;
    divs[0] = 1;
    while (v > 1) {
      const p = spf[v];
      let cnt = 0;
      while (v % p === 0) {
        v = (v / p) | 0;
        cnt++;
      }
      const sz = dlen;
      let mul = 1;
      for (let e = 1; e <= cnt; e++) {
        mul *= p;
        if (mul > n) break;
        for (let j = 0; j < sz; j++) {
          const nv = divs[j] * mul;
          if (nv <= n) divs[dlen++] = nv;
        }
      }
    }
    divs.subarray(0, dlen).sort();
    for (let j = dlen - 1; j >= 0; j--) {
      const d = divs[j];
      let s = dp[d] + dp[d - 1];
      if (s >= MOD) s -= MOD;
      dp[d] = s;
    }
  }
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    ans += dp[i];
    if (ans >= MOD) ans -= MOD;
  }
  print(ans);
}

solve();
printAll();
