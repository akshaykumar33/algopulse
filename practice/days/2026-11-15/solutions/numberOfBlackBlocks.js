var countBlackBlocks = function(m, n, coordinates) {
  const cnt = new Map();
  for (let i = 0; i < coordinates.length; i++) {
    const x = coordinates[i][0];
    const y = coordinates[i][1];
    for (let dr = -1; dr <= 0; dr++) {
      const r = x + dr;
      if (r < 0 || r >= m - 1) continue;
      for (let dc = -1; dc <= 0; dc++) {
        const c = y + dc;
        if (c < 0 || c >= n - 1) continue;
        const key = r * n + c;
        cnt.set(key, (cnt.get(key) || 0) + 1);
      }
    }
  }
  const ans = [0, 0, 0, 0, 0];
  for (const v of cnt.values()) {
    ans[v]++;
  }
  ans[0] = (m - 1) * (n - 1) - cnt.size;
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 3) {
      console.log(JSON.stringify(countBlackBlocks(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]))));
    }
  }
}

module.exports = countBlackBlocks;
