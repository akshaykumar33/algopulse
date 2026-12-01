var minimumDistance = function(word) {
  const dist = (a, b) => {
    if (a === 26) return 0;
    const ra = (a / 6) | 0, ca = a % 6;
    const rb = (b / 6) | 0, cb = b % 6;
    return Math.abs(ra - rb) + Math.abs(ca - cb);
  };
  let dp = new Int32Array(27).fill(1e9);
  dp[26] = 0;
  for (let i = 1; i < word.length; i++) {
    const prev = word.charCodeAt(i - 1) - 65;
    const cur = word.charCodeAt(i) - 65;
    const ndp = new Int32Array(27).fill(1e9);
    const dMove = dist(prev, cur);
    for (let other = 0; other <= 26; other++) {
      const val = dp[other];
      if (val >= 1e9) continue;
      if (val + dMove < ndp[other]) ndp[other] = val + dMove;
      const dOther = val + dist(other, cur);
      if (dOther < ndp[prev]) ndp[prev] = dOther;
    }
    dp = ndp;
  }
  let ans = 1e9;
  for (let i = 0; i <= 26; i++) {
    if (dp[i] < ans) ans = dp[i];
  }
  return ans;
};
var solve = minimumDistance;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = minimumDistance;
