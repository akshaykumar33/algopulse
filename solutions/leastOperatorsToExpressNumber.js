var leastOpsExpressTarget = function(x, target) {
  let pos = 0;
  let neg = 0;
  let k = 0;

  while (target > 0) {
    const cur = target % x;
    target = Math.floor(target / x);
    if (k === 0) {
      pos = cur * 2;
      neg = (x - cur) * 2;
    } else {
      const npos = Math.min(pos + cur * k, neg + (cur + 1) * k);
      const nneg = Math.min(pos + (x - cur) * k, neg + (x - cur - 1) * k);
      pos = npos;
      neg = nneg;
    }
    k++;
  }

  return Math.min(pos, neg + k) - 1;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      console.log(JSON.stringify(leastOpsExpressTarget(parsed[0], parsed[1])));
    }
  } catch (e) {}
}

module.exports = leastOpsExpressTarget;
