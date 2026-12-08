var checkPowersOfThree = function(n) {
  while (n > 0) {
    if (n % 3 === 2) return false;
    n = Math.floor(n / 3);
  }
  return true;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(checkPowersOfThree(JSON.parse(lines[i]))));
    }
  }
}

module.exports = checkPowersOfThree;
