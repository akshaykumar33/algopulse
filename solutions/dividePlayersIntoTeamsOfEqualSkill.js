var dividePlayers = function(skill) {
  const n = skill.length;
  const freq = new Int32Array(1001);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const x = skill[i];
    freq[x]++;
    total += x;
  }
  const pairs = n >> 1;
  if (total % pairs !== 0) return -1;
  const target = total / pairs;
  let ans = 0;
  for (let a = 1; a <= 1000; a++) {
    const ca = freq[a];
    if (ca === 0) continue;
    const b = target - a;
    if (b < 1 || b > 1000 || freq[b] !== ca) return -1;
    if (a === b && (ca & 1)) return -1;
    ans += ca * a * b;
  }
  return ans / 2;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(dividePlayers(JSON.parse(lines[i]))));
    }
  }
}

module.exports = dividePlayers;
