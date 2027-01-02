const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let sign = 1;
  if (pos < len && data.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val * sign;
}

const MOD = 1000000007;

function mulMod(a, b) {
  const aHi = a >>> 16;
  const aLo = a & 65535;
  const t = (aHi * b) % MOD;
  return (t * 65536 + aLo * b) % MOD;
}

function solve() {
  const n = nextInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();

  const dp = new Array(n + 2);
  for (let i = 0; i < n + 2; i++) {
    dp[i] = new Int32Array(n + 2);
    dp[i].fill(1);
  }

  for (let size = 2; size <= n; size++) {
    for (let l = 0; l + size - 1 < n; l++) {
      const r = l + size - 1;
      let res = dp[l + 1][r];
      if (a[l] < 0) {
        const target = -a[l];
        for (let k = l + 1; k <= r; k++) {
          if (a[k] === target) {
            const inside = k === l + 1 ? 1 : dp[l + 1][k - 1];
            const after = k === r ? 1 : dp[k + 1][r];
            res += mulMod(inside, after);
            if (res >= MOD) res -= MOD;
          }
        }
      }
      dp[l][r] = res;
    }
  }

  console.log(dp[0][n - 1]);
}

solve();
