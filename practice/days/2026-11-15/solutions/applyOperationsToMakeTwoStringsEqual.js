var minOperations = function(s1, s2, x) {
  const n = s1.length;
  const pos = [];
  for (let i = 0; i < n; i++) {
    if (s1[i] !== s2[i]) pos.push(i);
  }
  const m = pos.length;
  if (m % 2 !== 0) return -1;
  if (m === 0) return 0;

  let prev2 = 0;
  let prev1 = x;
  for (let i = 2; i <= m; i++) {
    const cur = Math.min(prev1 + x, prev2 + 2 * (pos[i - 1] - pos[i - 2]));
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1 / 2;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 3) {
      console.log(JSON.stringify(minOperations(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]))));
    }
  }
}

module.exports = minOperations;
