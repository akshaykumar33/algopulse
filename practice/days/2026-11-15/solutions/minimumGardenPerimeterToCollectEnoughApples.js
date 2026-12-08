var minimumPerimeter = function(neededApples) {
  let lo = 1;
  let hi = 100000;
  let ans = hi;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const apples = 2 * mid * (mid + 1) * (2 * mid + 1);
    if (apples >= neededApples) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ans * 8;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(minimumPerimeter(JSON.parse(lines[i]))));
    }
  }
}

module.exports = minimumPerimeter;
