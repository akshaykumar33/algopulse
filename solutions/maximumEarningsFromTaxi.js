var maxTaxiEarnings = function(n, rides) {
  const m = rides.length;
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    const e = rides[i][1];
    nxt[i] = head[e];
    head[e] = i;
  }
  const dp = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) {
    let best = dp[i - 1];
    for (let idx = head[i]; idx !== -1; idx = nxt[idx]) {
      const r = rides[idx];
      const cand = dp[r[0]] + (i - r[0] + r[2]);
      if (cand > best) best = cand;
    }
    dp[i] = best;
  }
  return dp[n];
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(maxTaxiEarnings(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = maxTaxiEarnings;
