var minimizeConcatenatedLength = function(words) {
  const INF = 1e9;
  let dp = new Int32Array(676).fill(INF);
  let ndp = new Int32Array(676).fill(INF);
  const w0 = words[0];
  dp[(w0.charCodeAt(0) - 97) * 26 + (w0.charCodeAt(w0.length - 1) - 97)] = w0.length;

  for (let idx = 1; idx < words.length; idx++) {
    ndp.fill(INF);
    const w = words[idx];
    const len = w.length;
    const f = w.charCodeAt(0) - 97;
    const l = w.charCodeAt(len - 1) - 97;
    for (let a = 0; a < 26; a++) {
      for (let b = 0; b < 26; b++) {
        const cur = dp[a * 26 + b];
        if (cur >= INF) continue;
        const c1 = cur + len - (b === f ? 1 : 0);
        const k1 = a * 26 + l;
        if (c1 < ndp[k1]) ndp[k1] = c1;
        const c2 = cur + len - (l === a ? 1 : 0);
        const k2 = f * 26 + b;
        if (c2 < ndp[k2]) ndp[k2] = c2;
      }
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }

  let ans = INF;
  for (let i = 0; i < 676; i++) {
    if (dp[i] < ans) ans = dp[i];
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(minimizeConcatenatedLength(JSON.parse(lines[i]))));
    }
  }
}

module.exports = minimizeConcatenatedLength;
