var longestSemiRepetitiveSubstring = function(s) {
  let l = 0;
  let lastPair = -1;
  let ans = 1;
  for (let r = 1; r < s.length; r++) {
    if (s[r] === s[r - 1]) {
      if (lastPair !== -1) l = lastPair;
      lastPair = r;
    }
    const len = r - l + 1;
    if (len > ans) ans = len;
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(longestSemiRepetitiveSubstring(JSON.parse(lines[i]))));
    }
  }
}

module.exports = longestSemiRepetitiveSubstring;
