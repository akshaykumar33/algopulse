var minDeletionSize = function(strs) {
  const n = strs.length;
  const m = strs[0].length;
  const sorted = new Uint8Array(n - 1);
  let ans = 0;

  for (let j = 0; j < m; j++) {
    let bad = false;
    for (let i = 0; i < n - 1; i++) {
      if (!sorted[i] && strs[i][j] > strs[i + 1][j]) {
        bad = true;
        break;
      }
    }
    if (bad) {
      ans++;
    } else {
      for (let i = 0; i < n - 1; i++) {
        if (!sorted[i] && strs[i][j] < strs[i + 1][j]) {
          sorted[i] = 1;
        }
      }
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
      console.log(JSON.stringify(minDeletionSize(JSON.parse(lines[i]))));
    }
  }
}

module.exports = minDeletionSize;
