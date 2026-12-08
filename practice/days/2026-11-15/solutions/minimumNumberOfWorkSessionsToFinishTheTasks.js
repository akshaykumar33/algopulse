var minSessions = function(tasks, sessionTime) {
  const n = tasks.length;
  const full = 1 << n;
  const dp = new Int32Array(full).fill(1e9);
  dp[0] = 16;
  for (let mask = 0; mask < full; mask++) {
    const cur = dp[mask];
    if (cur >= 1e9) continue;
    const s = cur >> 4;
    const u = cur & 15;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) continue;
      const nmask = mask | (1 << i);
      const t = tasks[i];
      const next = u + t <= sessionTime ? (s << 4) | (u + t) : ((s + 1) << 4) | t;
      if (next < dp[nmask]) dp[nmask] = next;
    }
  }
  return dp[full - 1] >> 4;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(minSessions(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = minSessions;
