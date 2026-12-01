var ways = function(pizza, k) {
  const MOD = 1000000007;
  const rows = pizza.length;
  const cols = pizza[0].length;
  const w = cols + 1;
  const suf = new Int32Array((rows + 1) * w);

  for (let r = rows - 1; r >= 0; r--) {
    for (let c = cols - 1; c >= 0; c--) {
      const apple = pizza[r][c] === 'A' ? 1 : 0;
      suf[r * w + c] = apple + suf[(r + 1) * w + c] + suf[r * w + c + 1] - suf[(r + 1) * w + c + 1];
    }
  }

  if (suf[0] < k) return 0;

  let dp = new Int32Array(rows * cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (suf[r * w + c] > 0) dp[r * cols + c] = 1;
    }
  }

  for (let p = 2; p <= k; p++) {
    const ndp = new Int32Array(rows * cols);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cur = suf[r * w + c];
        if (cur < p) continue;
        let sum = 0;
        for (let nr = r + 1; nr < rows; nr++) {
          if (cur - suf[nr * w + c] > 0) {
            sum += dp[nr * cols + c];
            if (sum >= MOD) sum -= MOD;
          }
        }
        for (let nc = c + 1; nc < cols; nc++) {
          if (cur - suf[r * w + nc] > 0) {
            sum += dp[r * cols + nc];
            if (sum >= MOD) sum -= MOD;
          }
        }
        ndp[r * cols + c] = sum;
      }
    }
    dp = ndp;
  }

  return dp[0];
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      console.log(JSON.stringify(ways(parsed[0], parsed[1])));
    }
  } catch (e) {}
}

module.exports = ways;
