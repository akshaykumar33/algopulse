var maxDistance = function(s, k) {
  const n = s.length;
  const targets = [
    ['N', 'E'],
    ['N', 'W'],
    ['S', 'E'],
    ['S', 'W']
  ];

  let maxD = 0;

  for (let t = 0; t < 4; t++) {
    const yTarget = targets[t][0];
    const xTarget = targets[t][1];
    let favorable = 0;
    let unfavorable = 0;

    for (let i = 0; i < n; i++) {
      const ch = s[i];
      if (ch === yTarget || ch === xTarget) {
        favorable++;
      } else {
        unfavorable++;
      }

      const d = (favorable - unfavorable) + 2 * Math.min(k, unfavorable);
      if (d > maxD) maxD = d;
    }
  }

  return maxD;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(maxDistance(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = maxDistance;
