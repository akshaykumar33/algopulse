var minFlips = function(s) {
  const n = s.length;
  let diff0 = 0;
  let ans = n;
  for (let i = 0; i < 2 * n; i++) {
    const c = s.charCodeAt(i % n) - 48;
    if (c !== (i & 1)) diff0++;
    if (i >= n) {
      const prevC = s.charCodeAt((i - n) % n) - 48;
      if (prevC !== ((i - n) & 1)) diff0--;
    }
    if (i >= n - 1) {
      const cur = diff0 < n - diff0 ? diff0 : n - diff0;
      if (cur < ans) ans = cur;
    }
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(minFlips(JSON.parse(lines[i]))));
    }
  }
}

module.exports = minFlips;
