var distributeCookies = function(cookies, k) {
  const n = cookies.length;
  const full = 1 << n;
  const subSum = new Int32Array(full);
  for (let mask = 1; mask < full; mask++) {
    const lsb = mask & -mask;
    const bit = 31 - Math.clz32(lsb);
    subSum[mask] = subSum[mask ^ lsb] + cookies[bit];
  }

  let dp = new Int32Array(subSum);
  let ndp = new Int32Array(full);
  for (let c = 2; c <= k; c++) {
    ndp[0] = 0;
    for (let mask = 1; mask < full; mask++) {
      let best = dp[mask];
      for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
        const cur = dp[mask ^ sub] > subSum[sub] ? dp[mask ^ sub] : subSum[sub];
        if (cur < best) best = cur;
      }
      ndp[mask] = best;
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }
  return dp[full - 1];
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(distributeCookies(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = distributeCookies;
