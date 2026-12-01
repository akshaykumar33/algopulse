var validSequence = function(word1, word2) {
  const n = word1.length;
  const m = word2.length;
  const lastMatch = new Int32Array(m + 1).fill(-1);
  lastMatch[m] = n;

  let p = n - 1;
  for (let i = m - 1; i >= 0; i--) {
    while (p >= 0 && word1.charCodeAt(p) !== word2.charCodeAt(i)) p--;
    lastMatch[i] = p;
    if (p >= 0) p--;
  }

  const res = new Int32Array(m);
  let used = false;
  let cur = 0;

  for (let i = 0; i < m; i++) {
    const targetCode = word2.charCodeAt(i);
    let chosen = -1;

    if (!used) {
      if (cur < n && word1.charCodeAt(cur) === targetCode) {
        chosen = cur;
      } else if (cur < n && lastMatch[i + 1] > cur) {
        chosen = cur;
        used = true;
      } else {
        while (cur < n && word1.charCodeAt(cur) !== targetCode) cur++;
        if (cur >= n) return [];
        chosen = cur;
      }
    } else {
      while (cur < n && word1.charCodeAt(cur) !== targetCode) cur++;
      if (cur >= n) return [];
      chosen = cur;
    }

    res[i] = chosen;
    cur = chosen + 1;
  }

  return Array.from(res);
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(validSequence(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = validSequence;
