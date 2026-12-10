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

  const n1 = nextInt();
  const n2 = nextInt();
  const k1 = nextInt();
  const k2 = nextInt();
  const MOD = 100000000;
  const stride = n2 + 1;
  const dp0 = new Int32Array((n1 + 1) * stride);
  const dp1 = new Int32Array((n1 + 1) * stride);
  dp0[0] = 1;
  dp1[0] = 1;

  for (let i = 0; i <= n1; i++) {
    for (let j = 0; j <= n2; j++) {
      if (i === 0 && j === 0) continue;
      let v0 = 0;
      const lim1 = i < k1 ? i : k1;
      for (let x = 1; x <= lim1; x++) {
        v0 += dp1[(i - x) * stride + j];
        if (v0 >= MOD) v0 -= MOD;
      }
      dp0[i * stride + j] = v0;

      let v1 = 0;
      const lim2 = j < k2 ? j : k2;
      for (let y = 1; y <= lim2; y++) {
        v1 += dp0[i * stride + (j - y)];
        if (v1 >= MOD) v1 -= MOD;
      }
      dp1[i * stride + j] = v1;
    }
  }

  let ans = dp0[n1 * stride + n2] + dp1[n1 * stride + n2];
  if (ans >= MOD) ans -= MOD;
  console.log(String(ans));
}

solve();
