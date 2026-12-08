var sumOfNumberAndReverse = function(num) {
  for (let x = 0; x <= num; x++) {
    let y = x;
    let r = 0;
    while (y > 0) {
      r = r * 10 + (y % 10);
      y = (y / 10) | 0;
    }
    if (x + r === num) return true;
  }
  return false;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(sumOfNumberAndReverse(JSON.parse(lines[i]))));
    }
  }
}

module.exports = sumOfNumberAndReverse;
