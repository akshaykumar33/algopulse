var smallestNumber = function(num) {
  if (num === 0) return 0;
  if (num > 0) {
    const d = String(num).split('').sort();
    if (d[0] === '0') {
      let i = 0;
      while (d[i] === '0') i++;
      d[0] = d[i];
      d[i] = '0';
    }
    return Number(d.join(''));
  }
  const d = String(-num).split('').sort((a, b) => (b > a ? 1 : b < a ? -1 : 0));
  return -Number(d.join(''));
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(smallestNumber(JSON.parse(lines[i]))));
    }
  }
}

module.exports = smallestNumber;
