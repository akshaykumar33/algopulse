var lengthAfterTransformations = function(s, t) {
  const MOD = 1000000007;
  const cnt = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    cnt[s.charCodeAt(i) - 97]++;
  }

  for (let step = 0; step < t; step++) {
    const z = cnt[25];
    for (let i = 25; i >= 1; i--) {
      cnt[i] = cnt[i - 1];
    }
    cnt[0] = z;
    cnt[1] = (cnt[1] + z) % MOD;
  }

  let total = 0;
  for (let i = 0; i < 26; i++) {
    total = (total + cnt[i]) % MOD;
  }
  return total;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    console.log(JSON.stringify(lengthAfterTransformations(JSON.parse(lines[0]), JSON.parse(lines[1]))));
  }
}

module.exports = lengthAfterTransformations;
