var numberToWords = function(num) {
  if (num === 0) return 'Zero';

  const below20 = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const tens = [
    '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'
  ];
  const scales = ['', 'Thousand', 'Million', 'Billion'];

  function chunk(x, out) {
    if (x >= 100) {
      out.push(below20[Math.floor(x / 100)], 'Hundred');
      x %= 100;
    }
    if (x >= 20) {
      out.push(tens[Math.floor(x / 10)]);
      x %= 10;
    }
    if (x > 0) {
      out.push(below20[x]);
    }
  }

  const parts = [];
  const divs = [1000000000, 1000000, 1000, 1];
  for (let i = 0; i < 4; i++) {
    const d = divs[i];
    const g = Math.floor(num / d);
    if (g > 0) {
      chunk(g, parts);
      if (scales[3 - i]) parts.push(scales[3 - i]);
      num %= d;
    }
  }

  return parts.join(' ');
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const lines = raw.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        console.log(JSON.stringify(numberToWords(JSON.parse(line))));
      }
    }
  } catch (e) {}
}

module.exports = numberToWords;
