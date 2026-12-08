var interchangeableRectangles = function(rectangles) {
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };
  const cnt = new Map();
  let ans = 0;
  for (let i = 0; i < rectangles.length; i++) {
    const w = rectangles[i][0];
    const h = rectangles[i][1];
    const g = gcd(w, h);
    const key = (w / g) * 100001 + (h / g);
    const c = cnt.get(key) || 0;
    ans += c;
    cnt.set(key, c + 1);
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(interchangeableRectangles(JSON.parse(lines[i]))));
    }
  }
}

module.exports = interchangeableRectangles;
