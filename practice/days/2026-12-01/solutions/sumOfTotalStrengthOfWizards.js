var totalStrength = function(strength) {
  const MOD = 1000000007;
  const n = strength.length;

  function mul(a, b) {
    a %= MOD;
    b %= MOD;
    if (a < 0) a += MOD;
    if (b < 0) b += MOD;
    const ah = a >>> 16;
    const al = a & 65535;
    return (((ah * b) % MOD) * 65536 + al * b) % MOD;
  }

  const left = new Int32Array(n).fill(-1);
  const right = new Int32Array(n).fill(n);
  const st = new Int32Array(n);
  let top = 0;

  for (let i = 0; i < n; i++) {
    while (top > 0 && strength[st[top - 1]] >= strength[i]) {
      right[st[--top]] = i;
    }
    if (top > 0) left[i] = st[top - 1];
    st[top++] = i;
  }

  const pref = new Int32Array(n + 1);
  const pp = new Int32Array(n + 2);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = (pref[i] + strength[i]) % MOD;
  }
  for (let i = 0; i <= n; i++) {
    pp[i + 1] = (pp[i] + pref[i]) % MOD;
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    const l = left[i] + 1;
    const r = right[i] - 1;
    const lenL = i - l + 1;
    const lenR = r - i + 1;

    let pos = pp[r + 2] - pp[i + 1];
    if (pos < 0) pos += MOD;
    let neg = pp[i + 1] - pp[l];
    if (neg < 0) neg += MOD;

    let tot = mul(lenL, pos) - mul(lenR, neg);
    if (tot < 0) tot += MOD;
    ans = (ans + mul(strength[i], tot)) % MOD;
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const lines = raw.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        console.log(JSON.stringify(totalStrength(JSON.parse(line))));
      }
    }
  } catch (e) {}
}

module.exports = totalStrength;
