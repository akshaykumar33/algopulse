var maximumGood = function(statements) {
  const n = statements.length;
  const goodMask = new Int32Array(n);
  const badMask = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    let gm = 0;
    let bm = 0;
    for (let j = 0; j < n; j++) {
      if (statements[i][j] === 1) gm |= (1 << j);
      else if (statements[i][j] === 0) bm |= (1 << j);
    }
    goodMask[i] = gm;
    badMask[i] = bm;
  }

  let ans = 0;
  const total = 1 << n;
  for (let mask = 1; mask < total; mask++) {
    let cnt = 0;
    for (let t = mask; t > 0; t &= t - 1) cnt++;
    if (cnt <= ans) continue;
    let ok = true;
    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) {
        if ((mask & goodMask[i]) !== goodMask[i] || (mask & badMask[i]) !== 0) {
          ok = false;
          break;
        }
      }
    }
    if (ok) ans = cnt;
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const lines = raw.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        console.log(JSON.stringify(maximumGood(JSON.parse(line))));
      }
    }
  } catch (e) {}
}

module.exports = maximumGood;
