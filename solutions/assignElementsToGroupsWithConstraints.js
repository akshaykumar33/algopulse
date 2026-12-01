var assignElements = function(groups, elements) {
  let maxG = 0;
  for (let i = 0; i < groups.length; i++) {
    if (groups[i] > maxG) maxG = groups[i];
  }

  const firstIdx = new Int32Array(maxG + 1).fill(-1);
  for (let j = 0; j < elements.length; j++) {
    const val = elements[j];
    if (val <= maxG && firstIdx[val] === -1) {
      firstIdx[val] = j;
    }
  }

  const best = new Int32Array(maxG + 1).fill(-1);
  for (let v = 1; v <= maxG; v++) {
    const idx = firstIdx[v];
    if (idx !== -1) {
      for (let m = v; m <= maxG; m += v) {
        if (best[m] === -1 || idx < best[m]) {
          best[m] = idx;
        }
      }
    }
  }

  const ans = new Int32Array(groups.length);
  for (let i = 0; i < groups.length; i++) {
    ans[i] = best[groups[i]];
  }

  return Array.from(ans);
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(assignElements(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = assignElements;
