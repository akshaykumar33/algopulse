var maximizeWin = function(prizePositions, k) {
  const n = prizePositions.length;
  const dp = new Int32Array(n);
  let l = 0;
  let ans = 0;
  for (let r = 0; r < n; r++) {
    while (prizePositions[r] - prizePositions[l] > k) l++;
    const cur = r - l + 1;
    const prev = l > 0 ? dp[l - 1] : 0;
    if (cur + prev > ans) ans = cur + prev;
    dp[r] = r > 0 && dp[r - 1] > cur ? dp[r - 1] : cur;
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(maximizeWin(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = maximizeWin;
